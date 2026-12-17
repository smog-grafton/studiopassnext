import { useState } from 'react'
import {
  BatteryFull,
  Check,
  ChevronDown,
  Headphones,
  PhoneCall,
  Radio,
  Signal,
  Wifi,
} from 'lucide-react'
import { Cover } from '@/components/media/Graphics'
import { Placement } from '@/components/media/Placement'
import { stations, poll, songs, type Mode } from '@/data/demo'
import { studioReply, type Round, type Send } from './model'

type Props = { mode: Mode; round: Round; send: Send }

function ListenerPanel({ mode, round, send }: Props) {
  const [selection, select] = useState(0)
  const [draft, write] = useState('A shoutout to everyone heading home!')
  const { handled, requested, call, vote, message } = round
  if (mode === 'request')
    return (
      <>
        <h4>Request a song</h4>
        <div className="options">
          {songs.map((song, i) => (
            <button
              key={song.title}
              aria-pressed={selection === i}
              className="option"
              disabled={!!requested}
              onClick={() => select(i)}
            >
              <Cover song={song} />
              <span>
                <b>{song.title}</b>
                <small>{song.artist}</small>
              </span>
              {selection === i && <Check size={18} className="ml-auto text-brand" />}
            </button>
          ))}
        </div>
        <button
          disabled={!!requested}
          className="action"
          onClick={() => send({ requested: songs[selection] })}
        >
          {requested ? (handled ? 'Selected by presenter' : 'In the studio queue') : 'Send request'}
        </button>
      </>
    )
  if (mode === 'vote')
    return (
      <>
        <h4>{poll.question}</h4>
        <div className="options">
          {poll.options.map((option, i) => (
            <button
              className="option"
              key={option.label}
              onClick={() => select(i)}
              disabled={vote !== null}
              aria-pressed={selection === i}
            >
              <span className="option-radio" />
              {option.label}
            </button>
          ))}
        </div>
        <button className="action" disabled={vote !== null} onClick={() => send({ vote: selection })}>
          {vote === null ? 'Cast vote' : 'Vote counted'}
        </button>
      </>
    )
  if (mode === 'call')
    return (
      <>
        <div className="call-panel text-center">
          <span className="call-symbol">{handled ? <Headphones /> : <PhoneCall />}</span>
          <h4>{handled ? 'Ready for the host' : call ? 'Waiting for screening' : 'Join the show'}</h4>
          <p>
            {handled
              ? 'The studio has prepared your call.'
              : call
                ? 'The studio can see you in the call queue.'
                : 'Ask to speak with the presenter on air.'}
          </p>
        </div>
        <button className="action" disabled={call} onClick={() => send({ call: true })}>
          {call ? 'Call requested' : 'Request a call'}
        </button>
      </>
    )
  return (
    <>
      <h4>Message the studio</h4>
      {message ? (
        <div className="thread">
          <p>{message}</p>
          {handled && <p>{studioReply}</p>}
        </div>
      ) : (
        <textarea
          aria-label="Demo message"
          value={draft}
          maxLength={80}
          onChange={(e) => write(e.target.value)}
        />
      )}
      <button
        className="action"
        disabled={!!message || !draft.trim()}
        onClick={() => send({ message: draft.trim() })}
      >
        {message ? 'Message sent' : 'Send message'}
      </button>
    </>
  )
}

export function Phone({
  mode,
  round,
  send,
  stationId,
  onStation,
}: Props & { stationId: number; onStation: (id: number) => void }) {
  const station = stations[stationId]
  return (
    <section className="phone" aria-label="Listener app">
      <div className="phone-status flex justify-between items-center" aria-hidden="true">
        <span>5:28</span>
        <i />
        <div className="flex gap-1 items-center">
          <Signal size={14} />
          <Wifi size={14} />
          <BatteryFull size={16} />
        </div>
      </div>
      <div className="phone-show flex items-center gap-3">
        <span className="station-art">
          <Radio size={25} />
        </span>
        <div className="min-w-0">
          <label className="station-select">
            <span>{station.name}</span>
            <ChevronDown size={16} />
            <select
              aria-label="Demo station"
              value={stationId}
              onChange={(e) => onStation(Number(e.target.value))}
            >
              {stations.map((option, i) => (
                <option key={option.name} value={i}>
                  {option.name}
                </option>
              ))}
            </select>
          </label>
          <small>{station.show}</small>
        </div>
      </div>
      <div className="phone-panel">
        <ListenerPanel mode={mode} round={round} send={send} />
      </div>
      <span className="home-indicator" />
    </section>
  )
}

export function Listener(props: Parameters<typeof Phone>[0]) {
  return (
    <Placement slot="listener" className="phone custom-phone" sizes="320px">
      <Phone {...props} />
    </Placement>
  )
}

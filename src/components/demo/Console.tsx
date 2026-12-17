import { Portrait } from '@/components/media/Portrait'
import { Check, Radio, SlidersHorizontal } from 'lucide-react'
import { Placement } from '@/components/media/Placement'
import { Cover, Wave } from '@/components/media/Graphics'
import { art } from '@/config/media'
import {
  callers,
  listeners,
  messages,
  poll,
  queue,
  type Listener,
  type Mode,
  type Station,
} from '@/data/demo'
import { pollTotals, studioReply, type Round } from './model'

type Props = { mode: Mode; round: Round; handle: () => void }

function Avatar({ person }: { person: Listener }) {
  return <Portrait src={person.image} name={person.name} size={38} />
}

function StudioPanel({ mode, round, handle }: Props) {
  const { requested, vote, call, message, handled } = round
  const person = listeners.amina
  const action = (label: string, done: string) => (
    <button className="studio-action" onClick={handle} disabled={handled}>
      {handled ? (
        <>
          <Check size={16} />
          {done}
        </>
      ) : (
        label
      )}
    </button>
  )
  if (mode === 'request') {
    const requests = requested ? [{ listener: person, song: requested }, ...queue] : queue
    return (
      <>
        <h4>
          Song requests <span>{requests.length}</span>
        </h4>
        {requests.map(({ listener, song }) => (
          <div className={'queue-row ' + (person === listener ? 'incoming' : '')} key={listener.name}>
            <Cover song={song} />
            <div>
              <b>{song.title}</b>
              <small>{song.artist}</small>
            </div>
            <span className="row-meta">{listener.name}</span>
            {person === listener ? (
              action('Select song', 'Up next')
            ) : (
              <small className="row-end">Queued</small>
            )}
          </div>
        ))}
      </>
    )
  }
  if (mode === 'vote') {
    const { total, percentages } = pollTotals(vote)
    return (
      <>
        <h4>
          {poll.question} <span>{total} votes</span>
        </h4>
        {poll.options.map(({ label }, i) => (
          <div className="poll-row" key={label}>
            <div className="flex justify-between">
              <span>
                {label}
                {vote === i && <em> +1 vote</em>}
              </span>
              <b>{percentages[i]}%</b>
            </div>
            <div className="result-track">
              <i style={{ width: percentages[i] + '%' }} />
            </div>
          </div>
        ))}
      </>
    )
  }
  if (mode === 'call')
    return (
      <>
        <h4>
          Call queue <span>{call ? 3 : 2}</span>
        </h4>
        {call && (
          <div className="queue-row incoming">
            <Avatar person={person} />
            <div>
              <b>{person.name}</b>
              <small>{person.location}</small>
            </div>
            {action('Screen call', 'Ready for host')}
          </div>
        )}
        {callers.map(({ listener, status }) => (
          <div className="queue-row" key={listener.name}>
            <Avatar person={listener} />
            <div>
              <b>{listener.name}</b>
              <small>{listener.location}</small>
            </div>
            <small className="ml-auto">{status}</small>
          </div>
        ))}
      </>
    )
  return (
    <>
      <h4>
        Studio inbox <span>{messages.length + Number(!!message)}</span>
      </h4>
      {message && (
        <div className="queue-row incoming">
          <Avatar person={person} />
          <div>
            <b>{person.name}</b>
            <small>{message}</small>
          </div>
          {action('Reply', 'Replied')}
        </div>
      )}
      {handled && <div className="studio-reply">{studioReply}</div>}
      {messages.map(({ listener, text }) => (
        <div className="queue-row" key={listener.name}>
          <Avatar person={listener} />
          <div>
            <b>{listener.name}</b>
            <small>{text}</small>
          </div>
        </div>
      ))}
    </>
  )
}

export function Console({ station, ...props }: Props & { station: Station }) {
  return (
    <Placement slot="console" className="console custom-console">
      <section className="console" aria-label="Studio console">
        <div className="console-top flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={18} />
            Studio console
          </div>
          <div className="flex items-center gap-3">
            <span className="on-air">
              <i />
              On air
            </span>
            <Portrait src={art.host} name="Presenter" size={32} />
          </div>
        </div>
        <div className="show-info flex items-center gap-3">
          <Radio size={24} />
          <b>{station.show}</b>
          <span>·</span>
          {station.name}
          <Wave compact />
        </div>
        <div className="studio-panel" aria-live="polite">
          <StudioPanel {...props} />
        </div>
      </section>
    </Placement>
  )
}

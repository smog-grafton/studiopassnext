'use client'

import { useRef, useState } from 'react'
import { RotateCcw, Smartphone, SlidersHorizontal, Check } from 'lucide-react'
import { modes, stations } from '@/data/demo'
import { Placement } from '@/components/media/Placement'
import { icons } from '@/components/media/Graphics'
import { initial, type Send } from './model'
import { Listener } from './Phone'
import { Console } from './Console'

export function Experience({ guide = false }: { guide?: boolean }) {
  const [selected, setSelected] = useState(0)
  const [stationId, setStation] = useState(0)
  const [round, update] = useState(initial)
  const [version, setVersion] = useState(0)
  const [side, view] = useState<'listener' | 'studio'>('listener')
  const [visited, complete] = useState<number[]>([])
  const surface = useRef<HTMLDivElement>(null)
  const start = useRef<{ x: number; y: number } | null>(null)
  const { id: mode, instruction } = modes[selected]
  const done = round.handled || round.vote !== null
  function reset(i = selected) {
    setSelected(i)
    update(initial)
    view('listener')
    setVersion((n) => n + 1)
  }
  function finish() {
    complete((current) => (current.includes(selected) ? current : [...current, selected]))
  }
  const send: Send = (patch) => {
    update({ ...initial, ...patch })
    view('studio')
    // Move the reading position with the single-screen handoff on phones.
    if (window.matchMedia('(max-width: 740px)').matches) {
      requestAnimationFrame(() => {
        const studio = surface.current?.querySelector<HTMLElement>('.receiver')
        studio?.focus({ preventScroll: true })
        if (studio && studio.getBoundingClientRect().top < 72)
          surface.current?.querySelector('.side-control')?.scrollIntoView({ block: 'start' })
      })
    }
    if (patch.vote !== undefined) finish()
  }
  function feedback() {
    if (round.vote !== null) return 'Your vote is included in the studio results.'
    if (round.requested)
      return round.handled
        ? 'The presenter picked your song to play next.'
        : 'Your request arrived. Select it in the studio queue.'
    if (round.call)
      return round.handled
        ? 'Your call is ready for the presenter.'
        : 'Your call is in the queue. Screen it in the studio.'
    if (round.message)
      return round.handled
        ? 'The presenter replied to your message.'
        : 'Your message arrived. Reply from the studio.'
    return instruction
  }
  const Heading = guide ? 'h1' : 'h2'
  const next = modes.findIndex((_, i) => !visited.includes(i))
  return (
    <section className={'experience ' + (guide ? 'walkthrough' : '')} aria-labelledby="how-heading">
      <div className="wrap">
        <div className="demo-heading">
          <Heading id="how-heading" className="poster">
            {guide ? (
              <>
                Play <em>both sides.</em>
              </>
            ) : (
              <>
                From your phone <em>to the studio.</em>
              </>
            )}
          </Heading>
          {guide && (
            <p className="intro">
              Pick a station, take part as a listener, then take the presenter’s seat. Try all four
              interactions with sample data.
            </p>
          )}
        </div>
        <div className="mode-switch" role="group" aria-label="Choose a demo">
          {modes.map(({ id, name, short }, i) => {
            const Icon = guide && visited.includes(i) ? Check : icons[id]
            return (
              <button key={id} title={name} aria-pressed={i === selected} onClick={() => reset(i)}>
                <Icon size={21} />
                <span>{name}</span>
                <span>{short}</span>
              </button>
            )
          })}
        </div>
        <Placement slot={mode} className="custom-demo" sizes="90vw">
          <div className="stage" ref={surface}>
            <div className="stage-tools">
              <span className="demo-label">
                {guide ? visited.length + ' of 4 tried' : 'Interactive demo'}
              </span>
              <p role="status">{feedback()}</p>
              <button onClick={() => reset()}>
                <RotateCcw size={16} />
                Reset
              </button>
            </div>
            <div className="side-control" role="group" aria-label="Choose a screen">
              <button aria-pressed={side === 'listener'} onClick={() => view('listener')}>
                <Smartphone size={17} />
                Listener
              </button>
              <button aria-pressed={side === 'studio'} onClick={() => view('studio')}>
                <SlidersHorizontal size={17} />
                Studio
              </button>
            </div>
            <div
              className={'devices side-' + side}
              key={version}
              onTouchStart={(e) => {
                const t = e.touches[0]
                start.current = (e.target as Element).closest('textarea,select')
                  ? null
                  : { x: t.clientX, y: t.clientY }
              }}
              onTouchEnd={(e) => {
                if (!start.current) return
                const t = e.changedTouches[0],
                  dx = t.clientX - start.current.x,
                  dy = t.clientY - start.current.y
                if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.7)
                  view(dx < 0 ? 'studio' : 'listener')
                start.current = null
              }}
            >
              <div className="sender">
                <Listener
                  mode={mode}
                  round={round}
                  send={send}
                  stationId={stationId}
                  onStation={(id) => {
                    setStation(id)
                    reset()
                  }}
                />
              </div>
              <div className={'transfer ' + (round !== initial ? 'transmitted' : '')} aria-hidden="true">
                <i />
              </div>
              <div className="receiver" tabIndex={-1}>
                <Console
                  station={stations[stationId]}
                  mode={mode}
                  round={round}
                  handle={() => {
                    update({ ...round, handled: true })
                    finish()
                  }}
                />
              </div>
            </div>
            {done && (
              <div className="demo-finish">
                <button
                  className="btn black"
                  onClick={() => {
                    if (next === -1) complete([])
                    reset(next < 0 ? 0 : next)
                    surface.current?.scrollIntoView({ block: 'nearest' })
                  }}
                >
                  {next < 0 ? 'Replay demos' : 'Try ' + modes[next].name.toLowerCase()}
                </button>
              </div>
            )}
          </div>
        </Placement>
      </div>
    </section>
  )
}

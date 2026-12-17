'use client'

import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { icons } from '@/components/media/Graphics'
import { Console } from '@/components/demo/Console'
import { initial, type Round } from '@/components/demo/model'
import { modes, songs, stations, type Mode } from '@/data/demo'

const scenes: Record<Mode, { patch: Partial<Round>; action: string; next: string; result: string }> = {
  request: {
    patch: { requested: songs[0] },
    action: 'Receive a song request',
    next: 'Amina has requested Slow Dancing. Select it for the show.',
    result: 'Slow Dancing is marked up next in the queue.',
  },
  call: {
    patch: { call: true },
    action: 'Receive a call',
    next: 'Screen the new caller before handing the call to the presenter.',
    result: 'Amina is ready for the presenter. The host decides when to bring her on air.',
  },
  vote: {
    patch: { vote: 1 },
    action: 'Receive a vote',
    next: 'Amapiano gained one vote. The presenter can share the updated split on air.',
    result: '',
  },
  message: {
    patch: { message: 'Could you give the team in Kampala a shoutout?' },
    action: 'Receive a message',
    next: 'Amina sent a shoutout. Reply to her from the inbox.',
    result: 'The reply appears in Amina’s app.',
  },
}

export function StudioDesk() {
  const [mode, select] = useState<Mode>('call')
  const [round, update] = useState<Round>({ ...initial, call: true })
  const scene = scenes[mode]
  return (
    <div className="studio-workbench">
      <div className="desk-menu">
        <span className="eyeline">Presenter demo</span>
        <div role="group" aria-label="Studio tools">
          {modes.map(({ id, name, short }) => {
            const Icon = icons[id]
            return (
              <button
                key={id}
                title={name}
                aria-pressed={mode === id}
                onClick={() => {
                  select(id)
                  update(initial)
                }}
              >
                <Icon size={19} />
                <span>{name}</span>
                <span>{short}</span>
              </button>
            )
          })}
        </div>
      </div>
      <div className="desk-main">
        <Console
          mode={mode}
          station={stations[0]}
          round={round}
          handle={() => update({ ...round, handled: true })}
        />
        <div className="desk-prompt">
          {round === initial ? (
            <>
              <p>Simulate a listener joining the programme.</p>
              <button className="btn primary" onClick={() => update({ ...initial, ...scene.patch })}>
                {scene.action}
              </button>
            </>
          ) : (
            <>
              <p role="status">{round.handled ? scene.result : scene.next}</p>
              <button onClick={() => update(initial)}>
                <RotateCcw size={16} /> Reset
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

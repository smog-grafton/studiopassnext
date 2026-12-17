'use client'

import { useState } from 'react'
import { Check, Plus, RotateCcw } from 'lucide-react'
import { Listener } from '@/components/demo/Phone'
import { initial } from '@/components/demo/model'
import { modes, stations } from '@/data/demo'
import { icons } from '@/components/media/Graphics'

export function ListenerPreview() {
  const [index, setIndex] = useState(0)
  const [followed, follow] = useState<number[]>([])
  const [mode, select] = useState(0)
  const [round, update] = useState(initial)
  const [version, reset] = useState(0)
  const saved = followed.includes(index)
  function clear() {
    update(initial)
    reset((n) => n + 1)
  }
  return (
    <div className="listener-preview">
      <div className="station-follow">
        <span className="eyeline">App demo</span>
        <button
          aria-pressed={saved}
          aria-label={(saved ? 'Unfollow ' : 'Follow ') + stations[index].name}
          onClick={() => follow(saved ? followed.filter((id) => id !== index) : [...followed, index])}
        >
          {saved ? <Check size={16} /> : <Plus size={16} />}
          {saved ? 'Following' : 'Follow'} {stations[index].name}
        </button>
      </div>
      <Listener
        key={version}
        stationId={index}
        onStation={(v) => {
          setIndex(v)
          clear()
        }}
        round={round}
        mode={modes[mode].id}
        send={(patch) => update({ ...initial, ...patch })}
      />
      <div className="app-dock" role="group" aria-label="App actions">
        {modes.map(({ id, short, name }, i) => {
          const Icon = icons[id]
          return (
            <button
              key={id}
              title={name}
              aria-pressed={i === mode}
              onClick={() => {
                select(i)
                clear()
              }}
            >
              <Icon size={18} />
              {short}
            </button>
          )
        })}
        <button aria-label="Reset app demo" onClick={clear}>
          <RotateCcw size={17} />
          Reset
        </button>
      </div>
    </div>
  )
}

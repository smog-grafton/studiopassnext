'use client'
import { useState } from 'react'
import { Portrait } from '@/components/media/Portrait'
import { activity, messages, songs } from '@/data/demo'
import { icons } from '@/components/media/Graphics'

export function Activity() {
  const [selected, choose] = useState(0)
  const { id, title, listener } = activity[selected]
  const content = {
    request: (
      <>
        {songs[0].title} <span>· {songs[0].artist}</span>
      </>
    ),
    vote: <>Voted for Amapiano</>,
    call: <>Waiting to join the show</>,
    message: <>“{messages[1].text}”</>,
  }
  return (
    <div className="activity" role="group" aria-label="Studio demo">
      <div className="activity-top">
        <span className="eyeline">
          <i /> Studio demo
        </span>
        <div className="activity-switch">
          {activity.map((item, i) => {
            const Icon = icons[item.id]
            return (
              <button
                key={item.id}
                title={item.title}
                aria-label={'Preview ' + item.title.toLowerCase()}
                aria-pressed={selected === i}
                onClick={() => choose(i)}
              >
                <Icon size={19} />
              </button>
            )
          })}
        </div>
      </div>
      <div className="activity-detail" aria-live="polite">
        <div key={id}>
          <Portrait name={listener.name} src={listener.image} size={52} />
          <div>
            <span className="activity-type">
              {title} <span>from {listener.name}</span>
            </span>
            <b>{content[id]}</b>
          </div>
        </div>
      </div>
    </div>
  )
}

'use client'

import { useState } from 'react'
import { Check, RotateCcw } from 'lucide-react'
import { campaigns } from '@/data/content'
import { Placement } from '@/components/media/Placement'
import { SignalArt } from '@/components/media/Graphics'
import { results } from '@/components/demo/model'

function Sample({ item }: { item: (typeof campaigns)[number] }) {
  const [selection, choose] = useState<number | null>(null)
  const totals =
    'votes' in item && selection !== null
      ? results(item.votes.map((v, i) => v + Number(i === selection)))
      : null
  return (
    <div className="campaign-sample">
      <div className="flex items-center justify-between gap-3">
        <span className="demo-label">Campaign demo</span>
        <button
          className="restart flex items-center gap-2"
          onClick={() => choose(null)}
          disabled={selection === null}
        >
          <RotateCcw size={16} />
          Reset
        </button>
      </div>
      <h4>{item.prompt}</h4>
      {'choices' in item ? (
        <div className="sample-options">
          {item.choices.map((label, i) => (
            <button
              key={label}
              aria-pressed={selection === i}
              disabled={selection !== null}
              onClick={() => choose(i)}
            >
              {totals && <span className="fill-bar" style={{ width: totals[i] + '%' }} />}
              <b>{label}</b>
              {totals ? (
                <span>{totals[i]}%</span>
              ) : 'answer' in item && selection !== null && item.answer === i ? (
                <Check size={19} />
              ) : null}
            </button>
          ))}
        </div>
      ) : (
        <div className="sample-request">
          <p>“{item.sample}”</p>
          <button className="action" onClick={() => choose(1)} disabled={selection !== null}>
            {selection ? 'In the demo queue' : 'Preview studio delivery'}
          </button>
        </div>
      )}
      <p role="status" className="sample-outcome">
        {selection === null
          ? 'choices' in item
            ? 'Pick an answer to try the demo.'
            : 'This example stays on your device.'
          : 'answer' in item
            ? selection === item.answer
              ? 'Correct! The studio sees your entry.'
              : 'The piano has 88 keys. Try again with Reset.'
            : totals
              ? 'Your choice is included in the sample results.'
              : 'The studio can now review the example request.'}
      </p>
    </div>
  )
}

export function Campaigns({ commercial = false }: { commercial?: boolean }) {
  const examples = commercial ? campaigns.slice(0, 2) : campaigns
  const [index, select] = useState(0)
  const item = campaigns[index]
  return (
    <section id="campaigns" className="campaigns wrap section-space" aria-labelledby="campaign-heading">
      <h2 className="poster" id="campaign-heading">
        {commercial ? (
          <>
            Put the audience <em>in the spot.</em>
          </>
        ) : (
          <>
            More ways <em>to join in.</em>
          </>
        )}
      </h2>
      <div className="campaign-tabs flex" role="group" aria-label="Campaign examples">
        {examples.map(({ type }, i) => (
          <button key={type} aria-pressed={index === i} onClick={() => select(i)}>
            {type}
          </button>
        ))}
      </div>
      <div className="campaign-layout" key={item.type}>
        <div className="campaign-visual">
          <Placement slot={item.image} sizes="(max-width: 780px) 90vw, 50vw">
            <SignalArt />
          </Placement>
          <div className="campaign-caption">
            <h3>{item.title}</h3>
            <p>{item.copy}</p>
          </div>
        </div>
        {item.image === 'campaign' ? (
          <Placement slot="brandDemo" className="brand-media">
            <Sample item={item} />
          </Placement>
        ) : (
          <Sample item={item} />
        )}
      </div>
    </section>
  )
}

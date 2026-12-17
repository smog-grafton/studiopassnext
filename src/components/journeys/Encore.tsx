'use client'
import { useState } from 'react'
import { Check, RotateCcw, Send } from 'lucide-react'
import { results } from '@/components/demo/model'
import { art } from '@/config/media'
import { Portrait } from '@/components/media/Portrait'

const formats = ['Acoustic set', 'Full band', 'DJ mix']
const counts = [6, 9, 5]

export function Encore() {
  const [choice, vote] = useState<number | null>(null)
  const shares = results(counts.map((n, i) => n + Number(choice === i)))
  return (
    <section className="encore">
      <div className="flex items-center justify-between">
        <span className="eyeline">Fan poll demo</span>
        {choice !== null && (
          <button className="restart flex items-center gap-2" onClick={() => vote(null)}>
            <RotateCcw size={17} />
            Replay
          </button>
        )}
      </div>
      <h2>How should we play the encore?</h2>
      <div className="sample-options">
        {formats.map((label, i) => (
          <button
            aria-pressed={choice === i}
            key={label}
            disabled={choice !== null}
            onClick={() => vote(i)}
          >
            {choice !== null && <i className="fill-bar" style={{ width: shares[i] + '%' }} />}
            <b>{label}</b>
            {choice !== null && (
              <span className="flex items-center gap-2">
                {choice === i && <Check size={16} />}
                {shares[i]}%
              </span>
            )}
          </button>
        ))}
      </div>
      <p role="status">
        {choice === null
          ? 'Vote as a fan to see the artist’s view.'
          : 'Artist view · 21 sample votes, including yours.'}
      </p>
    </section>
  )
}

export function FanMail() {
  const [draft, write] = useState('How did you choose the song that opens the show?')
  const [message, post] = useState('')
  const [selected, pick] = useState(false)
  return (
    <div className="fan-mail">
      <div className="flex items-center gap-3">
        <Portrait src={art.fan} name="Fan" size={44} />
        <span className="eyeline">{message ? 'Creator inbox' : 'Fan Q&A demo'}</span>
      </div>
      {message ? (
        <div role="status">
          <p>{message}</p>
          {selected ? (
            <>
              <strong>Selected for the Q&amp;A</strong>
              <button
                className="text-link"
                onClick={() => {
                  post('')
                  pick(false)
                }}
              >
                Ask another question
              </button>
            </>
          ) : (
            <button className="btn primary" onClick={() => pick(true)}>
              Select for the Q&amp;A
            </button>
          )}
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (draft.trim()) post(draft.trim())
          }}
        >
          <textarea
            maxLength={140}
            aria-label="Question for the creator"
            value={draft}
            onChange={(e) => write(e.target.value)}
          />
          <button className="btn primary" disabled={!draft.trim()}>
            <Send size={17} />
            Ask the creator
          </button>
        </form>
      )}
    </div>
  )
}

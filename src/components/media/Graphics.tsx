import Link from 'next/link'
import { AudioLines, ChartNoAxesColumn, MessageCircle, Music2, Phone } from 'lucide-react'
import { art } from '@/config/media'
import type { Mode, Song } from '@/data/demo'

export const icons = {
  request: Music2,
  vote: ChartNoAxesColumn,
  call: Phone,
  message: MessageCircle,
} satisfies Record<Mode, typeof Phone>

export function Brand() {
  return (
    <Link href="/" aria-label="StudioPass home" className="brand inline-flex items-center">
      <span className="brand-icon" aria-hidden="true" style={{ backgroundImage: `url(${art.mark})` }} />
      <span>
        Studio<span className="text-brand">Pass</span>
      </span>
    </Link>
  )
}

const heights = [10, 23, 32, 16, 43, 68, 40, 19, 35, 60, 88, 61, 38, 23, 36, 53, 33, 19, 28, 15, 8]

export function Wave({ compact = false }: { compact?: boolean }) {
  return (
    <svg aria-hidden="true" className="wave" viewBox="0 0 208 96" fill="none" preserveAspectRatio="none">
      {heights.map((h, i) => (
        <path
          key={i}
          d={`M${4 + i * 10} ${48 - h / 2}v${h}`}
          stroke="currentColor"
          strokeWidth={compact ? 7 : 6.5}
          strokeLinecap="round"
        />
      ))}
    </svg>
  )
}

export function Cover({ song }: { song: Song }) {
  return (
    <span aria-hidden="true" className={'cover ' + song.cover}>
      {song.cover === 'dusk' ? <span className="sun" /> : <AudioLines />}
    </span>
  )
}

export function SignalArt() {
  return (
    <div aria-hidden="true" className="signal-art">
      <Wave />
      <Wave compact />
    </div>
  )
}

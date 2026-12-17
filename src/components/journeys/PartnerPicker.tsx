'use client'
import { Suspense, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Check } from 'lucide-react'
import { links } from '@/config/links'
const tracks = [
  {
    id: 'station',
    role: 'Radio or TV station',
    title: 'Bring the studio team.',
    info: 'Tell us about your station and the shows you run. The team will guide you through console access, setup and presenter training.',
    url: '/for-broadcasters',
    action: 'Try the presenter console',
  },
  {
    id: 'creator',
    role: 'Artist, creator or channel',
    title: 'Introduce your channel.',
    info: 'Include your artist or channel name and a link to your work. Describe how you want fans to join your shows, from voting to live questions.',
    url: '/for-creators',
    action: 'Try a fan interaction',
  },
  {
    id: 'brand',
    role: 'Brand or advertiser',
    title: 'Describe the campaign.',
    info: 'Share the audience you want to reach, the broadcast format and what you want people to do during the spot. Choose Digital Channel / Brand on the form.',
    url: '/for-brands',
    action: 'Explore campaign formats',
  },
  {
    id: 'agency',
    role: 'Regional partner or agency',
    title: 'Introduce your agency.',
    info: 'Select Regional Partner / Agency in the application. Include the markets you work in and the stations, brands or creators you represent.',
    url: '/contact',
    action: 'Talk to the team',
  },
] as const
export function PartnerPicker() {
  return (
    <Suspense fallback={<Options />}>
      <PartnerSelection />
    </Suspense>
  )
}
function PartnerSelection() {
  const from = useSearchParams().get('type')
  const initial = Math.max(
    0,
    tracks.findIndex((track) => track.id === from),
  )
  return <Options key={initial} initial={initial} />
}
function Options({ initial = 0 }: { initial?: number }) {
  const [selected, choose] = useState(initial)
  const track = tracks[selected]
  return (
    <div className="partner-selector">
      <div className="partner-roles" role="group" aria-label="Partner type">
        {tracks.map(({ role }, i) => (
          <button key={role} aria-pressed={selected === i} onClick={() => choose(i)}>
            {role}
            <i>{selected === i && <Check size={16} />}</i>
          </button>
        ))}
      </div>
      <div className="partner-notes" key={track.role} aria-live="polite">
        <h2>{track.title}</h2>
        <p>{track.info}</p>
        <Link href={track.url} className="text-link">
          {track.action}
        </Link>
        <div className="application">
          <p>Have your name or organisation, country, phone number and business email ready.</p>
          <a className="btn light" href={links.partner}>
            Open partnership application
          </a>
        </div>
      </div>
    </div>
  )
}

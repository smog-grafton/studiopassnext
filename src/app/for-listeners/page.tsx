import Link from 'next/link'
import { Download } from 'lucide-react'
import { ListenerPreview } from '@/components/journeys/ListenerPreview'
import { Placement } from '@/components/media/Placement'
import { SignalArt } from '@/components/media/Graphics'
import { Campaigns } from '@/components/home/Campaigns'

export const metadata = {
  title: 'For listeners & viewers | StudioPass',
  description:
    'Follow a station, request music, call the show and join audience challenges from the StudioPass app.',
}
export default function Listeners() {
  return (
    <>
      <section className="listener-page">
        <div className="listener-photo">
          <Placement slot="audience" sizes="(max-width: 750px) 90vw, 45vw" priority>
            <SignalArt />
          </Placement>
        </div>
        <div className="wrap listener-layout">
          <div className="listener-copy">
            <p className="eyeline">For listeners &amp; viewers</p>
            <h1 className="poster">
              Pick a show.<span>Jump in.</span>
            </h1>
            <p className="intro">
              Follow a station or channel. Send a shoutout, vote for the next song or ask to go on air.
            </p>
            <Link href="/download" className="btn light">
              <Download size={18} />
              Get the app
            </Link>
          </div>
          <ListenerPreview />
        </div>
      </section>
      <Campaigns />
      <div className="wrap listener-next">
        <h2 className="poster">
          Where does your <em>request go?</em>
        </h2>
        <Link className="btn black" href="/how-it-works">
          See the studio side
        </Link>
      </div>
    </>
  )
}

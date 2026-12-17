import Link from 'next/link'
import { Download, Play } from 'lucide-react'
import { Wave, SignalArt } from '@/components/media/Graphics'
import { Placement } from '@/components/media/Placement'
import { Activity } from './Activity'

export function Hero() {
  return (
    <section className="hero" aria-labelledby="intro">
      <div className="studio-scene">
        <Placement slot="hero" sizes="(max-width: 1150px) 1180px, 100vw">
          <SignalArt />
        </Placement>
      </div>
      <div className="wrap hero-main">
        <div className="hero-copy">
          <h1 className="poster" id="intro">
            Your voice.
            <span>
              On air.
              <Wave />
            </span>
          </h1>
          <p className="intro">
            Request a song, vote in a live poll or call in to your favourite radio and TV shows.
          </p>
          <div className="cta-row">
            <Link href="/download" className="btn primary">
              <Download size={19} />
              Get the app
            </Link>
            <Link href="/how-it-works" className="hero-try text-link">
              <Play size={17} fill="currentColor" />
              Try the demo
            </Link>
          </div>
        </div>
        <Placement slot="activity" className="custom-activity">
          <Activity />
        </Placement>
      </div>
    </section>
  )
}

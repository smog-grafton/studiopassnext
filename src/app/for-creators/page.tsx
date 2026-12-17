import Link from 'next/link'
import { RecordSleeve } from '@/components/home/Audiences'
import { Encore, FanMail } from '@/components/journeys/Encore'
import { Placement } from '@/components/media/Placement'

export const metadata = {
  title: 'Artists, creators & digital channels | StudioPass',
  description: 'Let fans vote on your set, ask questions and take part in your channel.',
}
export default function Creators() {
  return (
    <>
      <section className="creator-page">
        <div className="wrap creator-intro">
          <div>
            <p className="eyeline">Artists, creators &amp; channels</p>
            <h1 className="poster">
              Let the fans <span>call it.</span>
            </h1>
            <p className="intro">
              Share your next release. Let listeners pick the encore. Give your audience a say in the
              show you make together.
            </p>
            <Link className="btn black" href="/partners?type=creator">
              Start a channel
            </Link>
          </div>
          <div className="artist-cover">
            <Placement slot="artist">
              <RecordSleeve />
            </Placement>
            <Placement slot="encore" className="encore-media">
              <Encore />
            </Placement>
          </div>
        </div>
      </section>
      <section className="community-wrap wrap section-space">
        <Placement slot="fanMail" className="mail-media">
          <FanMail />
        </Placement>
        <div>
          <h2 className="poster">
            Your channel.
            <br />
            <em>Their questions.</em>
          </h2>
          <p className="intro">
            Bring a fan’s question into your next podcast, stream or live Q&amp;A. Try sending one, then
            choose it from the creator inbox.
          </p>
          <Link href="/partners?type=creator" className="text-link">
            Join as an artist or creator
          </Link>
        </div>
      </section>
    </>
  )
}

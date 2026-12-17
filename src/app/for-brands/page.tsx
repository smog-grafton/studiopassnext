import Link from 'next/link'
import { Campaigns } from '@/components/home/Campaigns'
import { Placement } from '@/components/media/Placement'
import { SignalArt } from '@/components/media/Graphics'
export const metadata = {
  title: 'Brand campaigns | StudioPass',
  description:
    'Explore sponsored polls, prize challenges and audience conversations on radio, TV and creator channels.',
}
export default function Brands() {
  return (
    <>
      <section className="brand-page">
        <div className="wrap brand-story">
          <div className="brand-message">
            <p className="eyeline">For brands &amp; advertisers</p>
            <h1 className="poster">
              Give your ad <span>a reply.</span>
            </h1>
            <p className="intro">
              Ask a question on air. Get an answer on a phone. Bring sponsored polls, challenges and
              direct chat to radio, TV and creator channels.
            </p>
            <Link href="/partners?type=brand" className="btn black">
              Plan a campaign
            </Link>
          </div>
          <div className="brand-person">
            <Placement slot="sponsor" sizes="(max-width:700px) 100vw, 46vw" priority>
              <SignalArt />
            </Placement>
          </div>
        </div>
      </section>
      <Campaigns commercial />
      <div className="brand-end">
        <div className="wrap">
          <h2 className="poster">What would you ask?</h2>
          <Link className="btn black" href="/contact">
            Talk to StudioPass
          </Link>
        </div>
      </div>
    </>
  )
}

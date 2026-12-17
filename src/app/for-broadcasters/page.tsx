import Link from 'next/link'
import { StudioDesk } from '@/components/journeys/StudioDesk'
import { Placement } from '@/components/media/Placement'
import { SignalArt } from '@/components/media/Graphics'

export const metadata = {
  title: 'Radio & TV stations | StudioPass',
  description:
    'Try a presenter console. Screen incoming calls, sort audience requests, handle messages and see a live vote.',
}

export default function Broadcasters() {
  return (
    <>
      <section className="broadcast-page">
        <div className="wrap">
          <div className="broadcast-heading">
            <h1 className="poster">
              Run the room.<span>Work the mic.</span>
            </h1>
            <p className="intro">
              One studio console for your radio or TV team. Screen the next caller, check the vote and
              pick a request without losing the thread of the show.
            </p>
          </div>
          <StudioDesk />
        </div>
      </section>
      <section className="air-team">
        <Placement slot="broadcaster">
          <SignalArt />
        </Placement>
        <div>
          <h2 className="poster">
            In the studio,
            <br />
            <em>on your terms.</em>
          </h2>
          <p className="intro">
            Open the console in a modern browser alongside your existing audio setup. Your team reviews
            what comes in and decides what goes on air.
          </p>
          <p>StudioPass guides your team through setup, console access and presenter training.</p>
          <Link href="/partners" className="btn primary">
            Onboard your station
          </Link>
        </div>
      </section>
    </>
  )
}

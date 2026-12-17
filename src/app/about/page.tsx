import Link from 'next/link'
import { Placement } from '@/components/media/Placement'
import { SignalArt, Wave } from '@/components/media/Graphics'
import { Audiences } from '@/components/home/Audiences'
export const metadata = {
  title: 'About us | StudioPass',
  description: 'StudioPass is a media participation platform by Next Go Tech Africa in Kampala, Uganda.',
}
export default function About() {
  return (
    <>
      <section className="about-page">
        <Placement slot="campaign" sizes="100vw" priority>
          <SignalArt />
        </Placement>
        <div className="wrap">
          <p className="eyeline">About StudioPass</p>
          <h1 className="poster">
            A show has
            <br />
            two sides.
          </h1>
        </div>
      </section>
      <section className="wrap section-space about-story">
        <div>
          <Wave />
          <h2>Based in Kampala, Uganda.</h2>
          <p>StudioPass is a product of Next Go Tech Africa.</p>
        </div>
        <div>
          <p>
            A song request starts somewhere. On the way home, between classes, with friends around a
            radio. We built StudioPass to give it a way into the studio.
          </p>
          <p>
            Listeners and viewers use the app to reach radio stations, TV shows and creators. On the
            other side, presenters can hear from the audience, review calls and decide what to bring on
            air.
          </p>
          <Link className="text-link" href="/how-it-works">
            Follow a request into the studio
          </Link>
        </div>
      </section>
      <Audiences />
    </>
  )
}

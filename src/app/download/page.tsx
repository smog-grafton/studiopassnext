import Link from 'next/link'
import { Download } from '@/components/home/Download'
import { links } from '@/config/links'
export const metadata = {
  title: 'Download the Android app | StudioPass',
  description:
    'Get StudioPass directly from the official Android download or contact the team for help on another device.',
}

export default function GetApp() {
  return (
    <>
      <Download standalone />
      <section className="wrap section-space install-notes">
        <h2>Before your first show</h2>
        <div>
          <h3>On your Android phone</h3>
          <p>
            Open the APK from the official StudioPass site and follow your phone’s installation prompts.
            Sign in with a mobile number that can receive a verification text.
          </p>
          <h3>Choose a station or channel</h3>
          <p>
            Find a show and try a request, poll or call. Some actions use Studio Credits. You’ll see the
            cost before you confirm.
          </p>
          <p>
            StudioPass is for adults aged 18 and over. Read the{' '}
            <a href={links.terms}>terms of service</a> and <a href={links.privacy}>privacy policy</a>.
          </p>
          <Link className="btn black" href="/how-it-works">
            Try the demo first
          </Link>
        </div>
      </section>
    </>
  )
}

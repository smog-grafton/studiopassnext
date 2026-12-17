import Link from 'next/link'
import { PartnerPicker } from '@/components/journeys/PartnerPicker'
export const metadata = {
  title: 'Become a partner | StudioPass',
  description:
    'Choose your partner type, see what to prepare and open the official StudioPass application.',
}
export default function Partners() {
  return (
    <section className="partner-page">
      <div className="wrap">
        <div className="partner-title">
          <h1 className="poster">
            Partner with <em>StudioPass.</em>
          </h1>
          <p className="intro">Choose the work you do to see what to include in your application.</p>
        </div>
        <PartnerPicker />
        <div className="after-apply">
          <h2>What happens next?</h2>
          <p>
            The StudioPass team reviews your application and contacts you to discuss account setup and
            onboarding.
          </p>
          <Link href="/contact" className="text-link">
            Ask a question
          </Link>
        </div>
      </div>
    </section>
  )
}

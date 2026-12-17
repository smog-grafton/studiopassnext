import Link from 'next/link'
import { Mail, MessageSquareText } from 'lucide-react'
import { links } from '@/config/links'
import { FAQ } from '@/components/home/FAQ'
export const metadata = {
  title: 'Contact & support | StudioPass',
  description: 'Reach StudioPass for app assistance, partner onboarding, credits and account support.',
}
export default function Contact() {
  return (
    <>
      <section className="contact-page">
        <div className="wrap contact-layout">
          <div>
            <p className="eyeline">Contact &amp; support</p>
            <h1 className="poster">
              Talk to
              <br />
              <em>our team.</em>
            </h1>
            <p className="intro">
              Need help with the app, your account or a studio setup? Reach the team at Next Go Tech
              Africa.
            </p>
          </div>
          <div className="contact-list">
            <a href={links.email}>
              <Mail />
              <span>
                Email support<strong>support@studiopass.africa</strong>
              </span>
            </a>
            <a href={links.contact}>
              <MessageSquareText />
              <span>
                Describe your issue to the support team<strong>Open the contact form</strong>
              </span>
            </a>
            <div>
              <p>Joining as a partner?</p>
              <Link className="text-link" href="/partners">
                See the onboarding guide
              </Link>
            </div>
          </div>
        </div>
      </section>
      <FAQ />
      <div className="wrap account-links">
        <h2>Account &amp; credits</h2>
        <a href={links.refunds} className="text-link">
          Refund &amp; credit policy
        </a>
        <a href={links.deletion} className="text-link">
          Delete your account
        </a>
      </div>
    </>
  )
}

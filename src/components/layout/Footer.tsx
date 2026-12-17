import Link from 'next/link'
import { links } from '@/config/links'
import { Brand } from '@/components/media/Graphics'
import { roles } from '@/data/content'

export function Footer() {
  return (
    <footer className="site-foot">
      <div className="wrap">
        <div className="footer-inner">
          <div>
            <Brand />
            <p>
              By Next Go Tech Africa
              <br />
              Kampala, Uganda
            </p>
            <a href={links.email}>support@studiopass.africa</a>
          </div>
          <div>
            <h3>Who it’s for</h3>
            {roles.map((role) => (
              <Link key={role.id} href={role.href}>
                {role.label}
              </Link>
            ))}
          </div>
          <div>
            <h3>StudioPass</h3>
            <Link href="/how-it-works">How it works</Link>
            <Link href="/download">Get the app</Link>
            <Link href="/partners">Become a partner</Link>
            <Link href="/about">About us</Link>
            <Link href="/contact">Contact &amp; support</Link>
          </div>
          <div>
            <h3>Legal</h3>
            <a href={links.privacy}>Privacy policy</a>
            <a href={links.terms}>Terms of service</a>
            <a href={links.refunds}>Refund &amp; credit policy</a>
            <a href={links.deletion}>Account deletion</a>
          </div>
        </div>
        <div className="copyright">© 2026 Next Go Tech Africa. All rights reserved.</div>
      </div>
    </footer>
  )
}

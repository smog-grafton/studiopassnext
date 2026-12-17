import Link from 'next/link'
import { Download as Icon, Radio } from 'lucide-react'
import { links } from '@/config/links'
import { Placement } from '@/components/media/Placement'
import { Cover, Wave } from '@/components/media/Graphics'
import { songs } from '@/data/demo'

function MiniPhone() {
  return (
    <div className="mini-phone">
      <div className="flex items-center gap-2">
        <Radio size={22} />
        StudioPass
      </div>
      <Wave />
      <b>The Drive Home</b>
      <div className="mini-song flex items-center gap-3">
        <Cover song={songs[0]} />
        <span>
          Slow Dancing
          <br />
          <small>Song request</small>
        </span>
      </div>
    </div>
  )
}

export function Download({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? 'h1' : 'h2'
  return (
    <section
      className={standalone ? 'download standalone' : 'download'}
      id="download"
      aria-labelledby="download-heading"
    >
      <div className="wrap download-inner">
        <div className="download-copy">
          <Heading id="download-heading" className="poster">
            {standalone ? (
              <>
                Get <em>StudioPass.</em>
              </>
            ) : (
              <>
                Take the show <em>with you.</em>
              </>
            )}
          </Heading>
          <p>Download StudioPass, choose a station or channel and send your first request.</p>
          <div className="download-options">
            <Placement slot="androidQr" className="download-code" sizes="123px">
              {null}
            </Placement>
            <div>
              <a className="btn primary" href={links.apk}>
                <Icon size={20} /> Download for Android
              </a>
              <small>
                <span>Scan or click · </span>Free APK · 36 MB
              </small>
              <Link className="help-link" href="/contact">
                Need help with another device?
              </Link>
            </div>
          </div>
        </div>
        <div className="app-art">
          <Placement slot="download" priority={standalone} sizes="(max-width: 780px) 95vw, 50vw">
            <MiniPhone />
          </Placement>
        </div>
      </div>
    </section>
  )
}

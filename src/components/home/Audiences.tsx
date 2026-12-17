import Link from 'next/link'
import { roles } from '@/data/content'
import { Placement } from '@/components/media/Placement'
import { SignalArt, Wave } from '@/components/media/Graphics'
export function RecordSleeve() {
  return (
    <div className="fan-vote">
      <div className="record">
        <Wave />
      </div>
    </div>
  )
}
export function Audiences() {
  return (
    <section className="audiences" aria-labelledby="roles-heading">
      <div className="wrap">
        <h2 className="poster" id="roles-heading">
          Find your side <em>of the mic.</em>
        </h2>
      </div>
      <div className="role-strip">
        {roles.map((r) => (
          <Link key={r.id} href={r.href} className="role-panel">
            <Placement slot={r.image} sizes="(max-width:700px) 76vw, 30vw">
              {r.id === 'creators' ? <RecordSleeve /> : <SignalArt />}
            </Placement>
            <div>
              <h3 className="poster">{r.short}</h3>
              <p>{r.copy}</p>
              <span>Explore</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

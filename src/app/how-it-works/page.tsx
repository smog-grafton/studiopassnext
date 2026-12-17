import Link from 'next/link'
import { Experience } from '@/components/demo/Experience'
import { Wave } from '@/components/media/Graphics'
export const metadata = {
  title: 'Try the studio demo | StudioPass',
  description: 'Work both sides of a song request, a live call, a poll and an audience message.',
}
export default function Walkthrough() {
  return (
    <>
      <Experience guide />
      <div className="choose-side">
        <div className="wrap">
          <Link href="/for-listeners">
            <span className="eyeline">On your phone</span>
            <span className="poster">Join a show</span>
            <span className="text-link">Explore the app</span>
          </Link>
          <Wave />
          <Link href="/for-broadcasters">
            <span className="eyeline">At the console</span>
            <span className="poster">Run a show</span>
            <span className="text-link">Explore the studio</span>
          </Link>
        </div>
      </div>
    </>
  )
}

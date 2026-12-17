import { Hero } from '@/components/home/Hero'
import { Audiences } from '@/components/home/Audiences'
import { Experience } from '@/components/demo/Experience'
import { Reveal } from '@/components/media/Reveal'
import { Download } from '@/components/home/Download'

export default function Home() {
  return (
    <>
      <Hero />
      <Reveal>
        <Experience />
      </Reveal>
      <Reveal>
        <Audiences />
      </Reveal>
      <Reveal>
        <Download />
      </Reveal>
    </>
  )
}

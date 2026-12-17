import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import './globals.css'
import './navigation.css'
import './hero.css'
import './demo.css'
import './sections.css'
import './journeys.css'
const poster = localFont({
  src: '../../node_modules/@fontsource/anton/files/anton-latin-400-normal.woff2',
  weight: '400',
  variable: '--font-poster',
})

const display = localFont({
  src: '../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2',
  weight: '200 800',
  variable: '--font-display',
})
const body = localFont({
  src: '../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2',
  weight: '100 1000',
  variable: '--font-body',
})

export const metadata: Metadata = {
  title: 'StudioPass — Your voice. On air.',
  description:
    'Request a song, vote in a live poll or join your favourite show. See how StudioPass connects listeners, viewers, creators and broadcast studios.',
  openGraph: {
    title: 'StudioPass — Your voice. On air.',
    description: 'Join the conversation on your favourite radio and TV shows.',
    type: 'website',
  },
}
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={display.variable + ' ' + body.variable + ' ' + poster.variable}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  )
}

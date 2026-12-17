// All media URLs are relative to public/. See MEDIA.md for crops and replacement examples.
export type Asset = {
  type: 'image' | 'video'
  src: string
  direct?: boolean
  mobile?: string
  poster?: string
  alt: string
  autoplay?: boolean
  loop?: boolean
}

export const art = {
  mark: '/media/mark.png',
  amina: '/media/amina.webp',
  josh: '/media/josh.webp',
  zoe: '/media/zoe.webp',
  host: '/media/host.webp',
  fan: '/media/fan.webp',
}

export const placements = [
  'hero',
  'activity',
  'listener',
  'console',
  'request',
  'vote',
  'call',
  'message',
  'audience',
  'broadcaster',
  'artist',
  'encore',
  'fanMail',
  'sponsor',
  'campaign',
  'brandDemo',
  'challenge',
  'community',
  'download',
  'androidQr',
] as const
export type Placement = (typeof placements)[number]

export const media: Partial<Record<Placement, Asset>> = {
  hero: {
    type: 'image',
    src: '/media/on-air.webp',
    direct: true,
    alt: 'A smiling radio host speaking into a broadcast microphone',
  },
  audience: {
    type: 'image',
    src: '/media/listener.webp',
    alt: 'A listener wearing headphones checks her phone',
  },
  broadcaster: {
    type: 'image',
    src: '/media/presenter.webp',
    alt: 'Radio presenter at the studio mixing desk',
  },
  sponsor: {
    type: 'image',
    src: '/media/brand.webp',
    alt: 'A listener on a yellow sofa taking part by phone',
  },
  campaign: { type: 'image', src: '/media/poll.webp', alt: 'Friends voting on a phone together' },
  challenge: {
    type: 'image',
    src: '/media/challenge.webp',
    alt: 'Friends celebrating a challenge result',
  },
  community: {
    type: 'image',
    src: '/media/community.webp',
    alt: 'A listener reading a prayer request at home',
  },
  androidQr: {
    type: 'image',
    src: '/media/android.png',
    direct: true,
    alt: 'Scan to download the StudioPass Android APK on your phone',
  },
  download: {
    type: 'image',
    src: '/media/app.webp',
    alt: 'StudioPass phones showing a live show and an audience poll',
  },
}

import { art } from '@/config/media'

export const stations = [
  { name: 'Pulse FM', show: 'The Drive Home', initials: 'P', time: '4 – 7 PM' },
  { name: 'City Radio', show: 'Sunset Sessions', initials: 'C', time: '5 – 8 PM' },
] as const
export type Station = (typeof stations)[number]

export const listeners = {
  amina: { name: 'Amina', location: 'Kampala', image: art.amina },
  josh: { name: 'Josh', location: 'Jinja', image: art.josh },
  zoe: { name: 'Zoe', location: 'Entebbe', image: art.zoe },
} as const
export type Listener = (typeof listeners)[keyof typeof listeners]
export const songs = [
  { title: 'Slow Dancing', artist: 'Azawi', cover: 'dusk' },
  { title: 'Sitya Loss', artist: 'Eddy Kenzo', cover: 'groove' },
  { title: 'Love Nwantiti', artist: 'CKay', cover: 'wave' },
] as const
export type Song = (typeof songs)[number]
export const queue = [
  { listener: listeners.josh, song: songs[1] },
  { listener: listeners.zoe, song: songs[2] },
]
export const poll = {
  question: 'What should we play next?',
  options: [
    { label: 'Afrobeats', votes: 9 },
    { label: 'Amapiano', votes: 7 },
    { label: 'Dancehall', votes: 4 },
  ],
}
export const callers = [
  { listener: listeners.josh, status: 'Screening' },
  { listener: listeners.zoe, status: 'Waiting' },
]
export const messages = [
  { listener: listeners.zoe, text: 'Loving the mix today!' },
  { listener: listeners.josh, text: 'Hello from Jinja!' },
]
export const modes = [
  {
    id: 'request',
    name: 'Song requests',
    short: 'Songs',
    instruction: 'Choose a song and send it to the presenter.',
  },
  {
    id: 'vote',
    name: 'Live polls',
    short: 'Polls',
    instruction: 'Cast your vote and watch the studio results change.',
  },
  {
    id: 'call',
    name: 'Live calls',
    short: 'Calls',
    instruction: 'Join the queue, then screen your call in the studio.',
  },
  {
    id: 'message',
    name: 'Messages',
    short: 'Chat',
    instruction: 'Write to the show, then reply as the presenter.',
  },
] as const
export type Mode = (typeof modes)[number]['id']
export const activity = [
  { id: 'request', title: 'Song request', listener: listeners.amina },
  { id: 'vote', title: 'Live poll', listener: listeners.josh },
  { id: 'call', title: 'Incoming call', listener: listeners.zoe },
  { id: 'message', title: 'New message', listener: listeners.josh },
] as const

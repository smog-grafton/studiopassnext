import type { Placement } from '@/config/media'

export const roles = [
  {
    id: 'listeners',
    href: '/for-listeners',
    label: 'Listeners & viewers',
    short: 'Listeners',
    image: 'audience',
    copy: 'Send requests, vote or join a live call.',
  },
  {
    id: 'stations',
    href: '/for-broadcasters',
    label: 'Radio & TV stations',
    short: 'Broadcasters',
    image: 'broadcaster',
    copy: 'Manage calls, votes and requests in the studio.',
  },
  {
    id: 'creators',
    href: '/for-creators',
    label: 'Artists & creators',
    short: 'Creators',
    image: 'artist',
    copy: 'Bring fans into your shows and channels.',
  },
  {
    id: 'brands',
    href: '/for-brands',
    label: 'Brands & advertisers',
    short: 'Brands',
    image: 'sponsor',
    copy: 'Run sponsored polls and prize challenges.',
  },
] as const satisfies ReadonlyArray<{
  id: string
  href: string
  label: string
  short: string
  image: Placement
  copy: string
}>

export const campaigns = [
  {
    image: 'campaign',
    type: 'Sponsored poll',
    title: 'Let the audience choose.',
    copy: 'A sponsor asks listeners to pick a flavour during the breakfast show. The presenter can share the result before the next break.',
    prompt: 'Which flavour gets your vote?',
    choices: ['Mango', 'Passion fruit', 'Pineapple'],
    votes: [12, 10, 8],
  },
  {
    image: 'challenge',
    type: 'Prize challenge',
    title: 'Turn a clue into a challenge.',
    copy: 'The host gives a clue on air. Listeners enter the challenge on their phones, and the studio can review correct answers.',
    prompt: 'Which instrument has 88 keys?',
    choices: ['Guitar', 'Piano', 'Trumpet'],
    answer: 1,
  },
  {
    image: 'community',
    type: 'Prayer requests',
    title: 'Make space for community.',
    copy: 'A faith programme invites listeners to share prayer requests. The studio reviews them and chooses what to read on air.',
    prompt: 'Share a prayer request',
    sample: 'Please keep students sitting their exams this week in your prayers.',
  },
] as const

export const questions = [
  [
    'What is StudioPass?',
    'StudioPass connects listeners and viewers with radio and TV stations, artists and digital channels. You can send messages and voice notes, request music, vote, join challenges and ask to speak live.',
  ],
  [
    'Is the app free?',
    'StudioPass is free to download. Some interactions use Studio Credits. The app shows you the cost before you confirm an action.',
  ],
  [
    'Where can I download StudioPass?',
    'The Android app is available here as a direct APK download. For help with other devices, contact the StudioPass support team.',
  ],
  [
    'Does every request go on air?',
    'The studio team reviews messages, requests and calls. Presenters decide what to share on air.',
  ],
  [
    'How can my station or channel join?',
    'Choose Become a partner and complete the StudioPass application. The onboarding team will guide you through account setup, console access and presenter training.',
  ],
  [
    'What equipment does a studio need?',
    'The console runs in a modern browser on a studio computer, tablet or touchscreen alongside your existing mixer and audio setup.',
  ],
] as const

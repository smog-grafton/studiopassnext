# StudioPass website

StudioPass connects a listener’s phone to a presenter’s studio. This Next.js App Router project uses TypeScript, React, Tailwind CSS and locally served fonts. Each route is prerendered. All demo interactions use local component state and reset on reload. No message, vote or call reaches a real studio.

[Desktop](previews/desktop.jpg) · [Tablet](previews/tablet.jpg) · [Phone](previews/mobile.jpg) · [All pages](previews/pages.jpg) · [All pages on phones](previews/mobile-pages.jpg)

## Routes

| Route | What to try |
| --- | --- |
| `/` | Preview four incoming studio activities, send a request and explore the four audiences |
| `/how-it-works` | Change station, play both roles, finish all four scenes and replay |
| `/for-listeners` | Follow a station and try the app, a poll, a prize challenge or a prayer request |
| `/for-broadcasters` | Screen a caller, select a song, review the vote or reply from the studio |
| `/for-creators` | Vote on the encore, ask a question and select it in the creator inbox |
| `/for-brands` | Try an example sponsored poll and prize challenge |
| `/partners` | Choose an applicant type and continue to the official partnership form |
| `/about` | Learn about the Kampala team and choose a side of the broadcast |
| `/contact` | Browse FAQs, email support and find the existing support form and account tools |
| `/download` | Get the Android package, scan the desktop QR code or read installation guidance |

## Run locally

Use Node 22.13+ LTS or 24 LTS and npm. From the project root, run `npm ci` on a fresh checkout, then `npm run dev`. Open the local address printed by Next.js.

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check the app and browser tests with ESLint |
| `npm run typecheck` | Generate Next.js route types and check TypeScript |
| `npm run build` | Produce an optimized build in `.next` |
| `npm start` | Serve the production build |
| `npm test` | Run Playwright in installed Google Chrome, using a local server on port 3100 |
| `TEST_URL=http://127.0.0.1:3000 npm test` | Run against an existing server, such as the production build |

For Playwright Chromium instead of system Chrome, use `npx playwright install chromium` then `BROWSER_CHANNEL=chromium npm test`.

## Where to edit

- `src/app/page.tsx` composes the sections. The root layout owns fonts and metadata. The six CSS files in `src/app` separate shared rules, navigation, hero, product demonstrations, supporting sections and audience pages. Shared navigation lives in `src/components/layout`.
- `src/components/demo/Experience.tsx` owns the station and interaction round. Phone and console read the same round. Changing modes, changing stations or using Reset starts a new example. The poll totals are deterministic. At 740px and below the demo switches to the presenter after a send. Use the screen selector or swipe to go back. The audience-specific interactions live in `src/components/journeys`.
- `src/data/demo.ts` contains illustrative stations, shows, listeners and activity. `src/data/content.ts` contains audience descriptions, campaign examples and FAQs. No API keys or accounts are needed.
- `src/config/media.ts` and [the media guide](MEDIA.md) describe image, recording and component replacement.
- `src/config/links.ts` contains the live destinations. Get the app leads to the download page. Its final link and desktop QR code both use the official APK. The creator and advertiser buttons open their matching partner guidance. Applications, support submissions, policies and account deletion remain on the official site.

## Scope and sources

The [StudioPass website](https://studiopass.africa/) supplied the logo, brand colours, product scope and supporting imagery. The wide radio host portrait is an original generated illustration. The [media guide](MEDIA.md) records the prompt, source mapping and replacement instructions. The [partner application](https://studiopass.africa/onboard), [support](https://studiopass.africa/contact), [privacy policy](https://studiopass.africa/privacy), [terms](https://studiopass.africa/terms), [refund policy](https://studiopass.africa/refund) and [account deletion](https://studiopass.africa/account-deletion) pages responded successfully during implementation. The official download returned an Android package of 36,065,203 bytes. Store badges on the source homepage pointed back to its own download section. Add store links only after the listings are confirmed.

[Mentimeter](https://www.mentimeter.com/) informed the typography, audience navigation and participant-to-host interaction. [Riverside](https://riverside.com/) informed the studio-led opening and [Radio.co](https://www.radio.co/) informed the emphasis on studio workflows. All interface examples in this project are original. The mock participants, outcomes and station names do not represent customer records, endorsements or verified platform activity.

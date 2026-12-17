# StudioPass media guide

The registry lives in `src/config/media.ts`. Store files in `public/media/`. URLs in the registry begin with `/media/`. Names shown below for the illustrated scenes are suggested paths for future files. The app requests a file only when its slot is configured.

## Replace a placement

Add or update the matching key in the exported `media` object. For example, these two entries would replace the hero photo and the whole live-call scene.

```ts
hero: {
  type: 'image',
  src: '/media/studio-wide.webp',
  mobile: '/media/studio-portrait.webp',
  alt: 'A presenter screening a call beside a studio microphone',
},
call: {
  type: 'video',
  src: '/media/call.mp4',
  mobile: '/media/call-mobile.webm',
  poster: '/media/call-poster.webp',
  alt: 'A listener joins the queue and a screener prepares the call for the presenter',
  autoplay: true,
  loop: true,
},
```

- Omit or remove the key to show its React fallback. To change the animation, edit the children of the matching `Placement` in the named component. Failed media renders those same children.
- Images use Next.js responsive sources by default. Set `direct: true` for a precompressed image like the current portrait or a lossless QR code to bypass another resize and encode. A mobile variant is selected through 700 CSS pixels. Keep faces and important controls inside the central crop. The desktop hero fades into the copy on the left. Place the presenter near the right third of the wide image. Leave the lower right clear for the activity panel. The phone layout crops around the presenter and places the preview controls below the headline.
- Clips accept MP4 or WebM. Supply a compressed poster matching the opening frame, especially for reduced motion or manual playback. Prefer silent, short H.264 MP4 with fast start or VP9 WebM. Keep mobile files small and frame them vertically. Files have no audio controls and play muted inline. A play/pause button is provided. Autoplay and looping default to true. Playback pauses when less than one quarter of the clip is visible or the tab is hidden. A manual pause persists. Reduced motion disables autoplay.
- A whole-scene replacement takes precedence over the two devices and replaces their local controls for that mode. Keep the individual devices in React for the full two-way simulation. If supplying passive device captures, replace both sides together with matched content, or use a complete scene recording to keep actions and outcomes in sync.
- The remaining layout, copy and navigation stay in place when a file changes. Check both the image crop and the fallback after each edit.

## Placement manifest

All paths in this table are relative to `public/media/`. A photo or screenshot is static. Each row can also use the video behaviour above. For a new clip, use the same basename with `.mp4` or `.webm`, an optional `-mobile` version and a `-poster.webp` frame.

| ID and component | Current state and purpose | Recommended desktop / mobile | File or future path | Fallback and interaction |
| --- | --- | --- | --- | --- |
| hero · Hero | Generated illustration of a radio presenter | 1920×1024 / 900×1100 | on-air.webp | Branded waveform behind the headline |
| activity · Activity in Hero | Illustrative incoming studio activity | 840×320 / 760×240 | activity.webp | Manual previews for a request, vote, caller and message |
| listener · Listener in Phone | Illustrative listener app | 780×1200 portrait on both | listener-app.webp | Station picker and active interaction controls |
| console · Console | Illustrative presenter view | 1440×900 / 760×900 | studio-console.webp | Studio inbox, queue, voting results and presenter actions |
| request · Experience | Illustrative music request | 1920×960 / 864×1080 | request.mp4 | Choose a track, send it and pick it in the studio |
| vote · Experience | Illustrative audience poll | 1920×960 / 864×1080 | vote.mp4 | Cast one vote and see total and shares change |
| call · Experience | Illustrative live call | 1920×960 / 864×1080 | call.mp4 | Request a place in the queue and screen the caller |
| message · Experience | Illustrative message thread | 1920×960 / 864×1080 | message.mp4 | Write locally and see the presenter reply |
| audience · Audiences and Listeners | Original listener artwork, cropped | 1100×1100 / 900×900 | listener.webp | Waveform with listener benefit |
| broadcaster · Audiences and Broadcasters | Original presenter image | 1100×1100 / 900×900 | presenter.webp | Waveform with studio benefit |
| artist · Audiences and Creators | Artist artwork | 1100×1100 / 900×900 | artist.webp | CSS record with a StudioPass waveform |
| encore · Creators | Illustrative fan vote | 900×900 on both | encore.webp | Choose a set, see sample votes and replay |
| fanMail · Creators | Illustrative Q&A | 1000×800 / 750×600 | fan-mail.mp4 | Write a question, then select it in the creator inbox |
| sponsor · Audiences and Brands | Original brand artwork, cropped | 1100×1100 / 900×900 | brand.webp | Waveform with advertiser benefit |
| campaign · Campaigns and About | Original voting artwork | 1200×960 / 864×1080 | poll.webp | Waveform behind the campaign description |
| brandDemo · Campaigns | Illustrative sponsored poll | 1000×1000 on both | brand-demo.mp4 | Pick a flavour to update the sample results |
| challenge · Campaigns | Original challenge artwork | 1200×960 / 864×1080 | challenge.webp | Waveform behind a quiz with answer feedback |
| community · Campaigns | Original community artwork | 1200×960 / 864×1080 | community.webp | Waveform behind the community or prayer preview |
| download · Download | StudioPass promotional device image | 1440×1080 / 960×720 | app.webp | Illustrated phone, show and request. The download link remains outside the image |
| androidQr · Download | Official download address | 492×492 / hidden on mobile | android.png | Local QR code with a separate APK link |

## Provenance

The files in this table are locally optimized derivatives of assets on [StudioPass](https://studiopass.africa/). The photography, promotional renders and people in the examples illustrate use cases. Replace the existing phone artwork and simulated interfaces with approved current screens or recordings when available.

| Local asset | StudioPass source path |
| --- | --- |
| mark.png and app icon | /logo-icon.svg, original embedded PNG with transparent margin trimmed |
| presenter.webp | /images/hero-artist.jpg |
| listener.webp | /images/laptop-dashboard.png, listener side of the artwork |
| app.webp | /images/dual-phones-mockup.jpg |
| brand.webp | /campaigns/brand-campaigns.png |
| poll.webp, josh.webp, zoe.webp | /campaigns/polls-voting.png |
| challenge.webp, fan.webp | /campaigns/challenges-rewards.png |
| community.webp | /campaigns/prayer-requests.png |
| amina.webp | /images/audience-listeners.jpg |
| host.webp | /campaigns/live-calls.jpg |

The `art` map holds supporting marks and portraits. Use transparent PNG for the mark and square WebP crops of at least 96×96 for portraits. A failed portrait falls back to an initial, and the wordmark stays legible without the icon. Music thumbnails and waveforms use CSS and inline SVG.

## Android QR code

The `androidQr` image in `Download` is a static 492×492 PNG at `public/media/android.png`, displayed at 123×123 on desktop. It encodes the same official APK URL as the adjacent download button. The button works independently if the code is absent or the viewport is narrow. After changing `links.apk`, regenerate this asset with the updated URL and check it with a QR reader.

```sh
npx --yes qrcode@1.5.4 -o public/media/android.png -t png -s 12 -m 4 -e M 'https://studiopass.africa/studiopass-release.apk'
```

## Revised opening portrait

The wide opening uses `public/media/on-air.webp` in the hero slot. It is an illustrative studio portrait produced with the built-in image generation tool, compressed locally. The original StudioPass presenter image remains available for the broadcaster route. Keep faces towards the right of the wide shot for the portrait crop.

### Generation prompt

Use case: photorealistic-natural. A single full-bleed cinematic editorial photograph, very wide 2:1 landscape, for the opening of an East African radio show website. Photograph only, absolutely no lettering, overlays, typography, signage, logos, or UI. A stylish Black Ugandan woman radio DJ in her late 20s at a microphone in a professional Kampala studio. Natural joyful candid moment of conversation in a live broadcast, vibrant open smile, looking a little to her left at a guest beyond the camera. Wearing chunky professional black over-ear studio headphones over beautiful neat microbraids pulled back into a bun, small gold hoops, and a cobalt blue work jacket over a plain black top. Three-quarter close portrait with a clearly visible face, warm beautiful rich brown skin with real texture, catchlights and natural expression. Powerful cinematic framing. Place her eyes near x 72%, y 40% of frame. Frame from chest up, generous headroom above hair. One professional matte black cylindrical broadcast microphone with a foam cover comes up from lower centre into position to the left of her mouth, attached to a boom arm. Do not obstruct her face. Restrained lighting from warm amber practical lamps and a cobalt blue rim in a real low-lit recording studio. Dark window glass, hints of recording equipment and blue soundproof panels, soft out of focus practicals, very shallow depth, tactile, high contrast, premium editorial 35mm music photography. The left 46% of the photo is uninterrupted nearly black deep navy negative space of the defocused studio walls in deep shadow with minimal detail. Keep top edge dark. Keep all human features within the right half so the photograph can be cropped for mobile. This must feel like an authentic, well-observed photograph, never a staged stock headshot, plastic beauty retouching, 3D or illustration.

import { expect, test, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

function button(page: Page, name: string) {
  return page.getByRole('button', { name, exact: true })
}

const pages = [
  '/',
  '/for-listeners',
  '/for-broadcasters',
  '/for-creators',
  '/for-brands',
  '/how-it-works',
  '/partners',
  '/about',
  '/contact',
  '/download',
]

for (const width of [320, 375, 390, 430, 768, 1024, 1440, 1600]) {
  test('Responsive layout at ' + width, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (event) => {
      if (['error', 'warning'].includes(event.type())) errors.push(event.text())
    })
    await page.setViewportSize({ width, height: width < 768 ? 812 : 900 })
    await page.goto('/')
    await page.evaluate(() => document.fonts.ready)
    // Use a real scroll input before inspecting below-the-fold lazy images.
    await page.mouse.wheel(0, 100)
    for (const section of ['.hero', '.experience', '.audiences', '.download', 'footer']) {
      await page.locator(section).scrollIntoViewIfNeeded()
      await page.locator(section + ' img:visible').evaluateAll(async (images) => {
        await Promise.all(images.map((img) => (img as HTMLImageElement).decode()))
      })
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    }
    const missing = await page
      .locator('a[href^="#"]')
      .evaluateAll((anchors) =>
        anchors.map((a) => a.getAttribute('href')!).filter((link) => !document.querySelector(link)),
      )
    expect(missing).toEqual([])
    expect(errors).toEqual([])
  })
}

for (const width of [320, 1440]) {
  test('Connected phone and console at ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 })
    await page.goto('/')
    await page.getByRole('link', { name: 'Try the demo' }).click()
    await expect(page).toHaveURL(/how-it-works$/)
    const studio = page.locator('.stage .console')
    const app = page.locator('.stage .phone')
    await page.getByLabel('Demo station').selectOption('1')
    await expect(studio).toContainText('Sunset Sessions')
    await expect(studio).not.toContainText('Slow Dancing')
    await button(page, 'Send request').click()
    await expect(studio).toBeVisible()
    await expect(studio).toContainText('Slow Dancing')
    await button(page, 'Select song').click()
    await expect(app).toContainText('Selected by presenter')
    await page.locator('.stage').getByRole('button', { name: 'Reset' }).click()
    await expect(studio).not.toContainText('Slow Dancing')
    await button(page, width < 741 ? 'Polls' : 'Live polls').click()
    await expect(studio).toContainText('20 votes')
    await button(page, 'Amapiano').click()
    await button(page, 'Cast vote').click()
    await expect(studio).toContainText('21 votes')
    await expect(studio).toContainText('38%')
    if (width < 741) await button(page, 'Listener').click()
    await expect(button(page, 'Vote counted')).toBeDisabled()
    await button(page, width < 741 ? 'Calls' : 'Live calls').click()
    await button(page, 'Request a call').click()
    await expect(studio).toContainText('Amina')
    await button(page, 'Screen call').click()
    await expect(app).toContainText('Ready for the host')
    await button(page, width < 741 ? 'Chat' : 'Messages').click()
    await page.getByLabel('Demo message').fill('Hello from Kampala!')
    await button(page, 'Send message').click()
    await expect(studio).toContainText('Hello from Kampala!')
    await button(page, 'Reply').click()
    await expect(app).toContainText('We hear you')
    await expect(page.locator('.stage-tools')).toContainText('4 of 4 tried')
    await button(page, 'Replay demos').click()
    await expect(page.locator('.stage-tools')).toContainText('0 of 4 tried')
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
  })
}

test('Audience routes, station follows, FAQ and campaigns work on touch screens', async ({
  browser,
}) => {
  const page = await browser.newPage({
    hasTouch: true,
    isMobile: true,
    viewport: { width: 375, height: 812 },
    reducedMotion: 'reduce',
  })
  await page.goto('/')
  await button(page, 'Open menu').tap()
  const menu = page.getByRole('dialog')
  await menu.getByText('Brands & advertisers').tap()
  await expect(page).toHaveURL(/for-brands$/)
  await expect(menu).toBeHidden()
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden')
  await button(page, 'Mango').tap()
  await expect(page.locator('.campaign-sample')).toContainText('42%')
  await button(page, 'Prize challenge').tap()
  await button(page, 'Guitar').tap()
  await expect(page.locator('.sample-outcome')).toContainText('88 keys')
  await page.locator('.restart').tap()
  await button(page, 'Piano').tap()
  await expect(page.locator('.sample-outcome')).toContainText('Correct')
  await button(page, 'Open menu').tap()
  await menu.getByText('Listeners & viewers').tap()
  await expect(page).toHaveURL(/for-listeners$/)
  await button(page, 'Follow Pulse FM').tap()
  await page.getByLabel('Demo station').selectOption('1')
  await expect(button(page, 'Follow City Radio')).toBeVisible()
  await page.getByLabel('Demo station').selectOption('0')
  await button(page, 'Unfollow Pulse FM').tap()
  await button(page, 'Prayer requests').tap()
  await button(page, 'Preview studio delivery').tap()
  await expect(page.locator('.sample-outcome')).toContainText('review')
  await button(page, 'Open menu').tap()
  await menu.getByText('Contact', { exact: true }).tap()
  await expect(page).toHaveURL(/contact$/)
  await page.locator('summary').nth(1).tap()
  await expect(page.locator('details[open]')).toContainText('Studio Credits')
  await page.close()
})

test('Keyboard menu, preview controls and download destination', async ({ page }) => {
  await page.goto('/')
  const menu = button(page, 'Who it’s for')
  await menu.focus()
  await page.keyboard.press('Enter')
  await page.keyboard.press('Tab')
  await expect(
    page.getByRole('navigation').getByRole('link', { name: /Listeners & viewers/ }),
  ).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  for (const label of ['live poll', 'incoming call', 'new message', 'song request']) {
    await button(page, 'Preview ' + label).click()
    await expect(page.locator('.activity-type')).toHaveText(new RegExp(label, 'i'))
  }
  await expect(page.getByRole('link', { name: 'Download for Android' })).toHaveAttribute(
    'href',
    'https://studiopass.africa/studiopass-release.apk',
  )
})

for (const width of [375, 1440])
  for (const path of pages)
    test('Accessibility and navigation on ' + path + ' at ' + width, async ({ page }) => {
      await page.setViewportSize({ width, height: width < 740 ? 812 : 900 })
      await page.goto(path)
      await expect(page.locator('h1')).toHaveCount(1)
      const destinations = await page
        .locator('a[href^="/"]')
        .evaluateAll((els) => [...new Set(els.map((el) => (el as HTMLAnchorElement).pathname))].sort())
      expect(destinations).toEqual([...pages].sort())
      await page.evaluate(() => document.fonts.ready)
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
      const report = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze()
      expect(
        report.violations.map((v) => ({
          rule: v.id,
          items: v.nodes.map((n) => [n.target, n.failureSummary]),
        })),
      ).toEqual([])
    })

test('Broadcaster receives calls, votes, songs and messages', async ({ page }) => {
  await page.goto('/for-broadcasters')
  await button(page, 'Screen call').click()
  await expect(page.locator('.desk-prompt')).toContainText('ready for the presenter')
  await button(page, 'Song requests').click()
  await button(page, 'Receive a song request').click()
  await button(page, 'Select song').click()
  await expect(page.locator('.console')).toContainText('Up next')
  await button(page, 'Live polls').click()
  await button(page, 'Receive a vote').click()
  await expect(page.locator('.console')).toContainText('21 votes')
  await button(page, 'Messages').click()
  await button(page, 'Receive a message').click()
  await button(page, 'Reply').click()
  await expect(page.locator('.console')).toContainText('We hear you')
})

test('Fans choose the encore, ask a question and join as creators', async ({ page }) => {
  await page.goto('/for-creators')
  await button(page, 'Full band').click()
  await expect(page.locator('.encore')).toContainText('21 sample votes')
  await button(page, 'Replay').click()
  await expect(button(page, 'Full band')).toBeEnabled()
  await page.getByLabel('Question for the creator').fill('Where was the video filmed?')
  await button(page, 'Ask the creator').click()
  await expect(page.locator('.fan-mail')).toContainText('Where was the video filmed?')
  await button(page, 'Select for the Q&A').click()
  await expect(page.locator('.fan-mail')).toContainText('Selected for the Q&A')
  await page.getByRole('link', { name: 'Join as an artist or creator' }).click()
  await expect(page).toHaveURL(/partners\?type=creator$/)
  await expect(button(page, 'Artist, creator or channel')).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.partner-notes')).toContainText('Introduce your channel')
  await button(page, 'Regional partner or agency').click()
  await expect(page.locator('.partner-notes')).toContainText('Introduce your agency')
  await expect(page.getByRole('link', { name: 'Open partnership application' })).toHaveAttribute(
    'href',
    'https://studiopass.africa/onboard',
  )
})

test('Swipe both ways, switch views on send and close the phone menu', async ({ browser }) => {
  const page = await browser.newPage({
    hasTouch: true,
    isMobile: true,
    viewport: { width: 390, height: 844 },
    reducedMotion: 'reduce',
  })
  await page.goto('/how-it-works')
  const devices = page.locator('.devices')
  await devices.scrollIntoViewIfNeeded()
  const touch = await page.context().newCDPSession(page)
  async function swipe(start: number, end: number) {
    const y = (await devices.boundingBox())!.y + 35
    await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: start, y }] })
    await touch.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: end, y }] })
    await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  }
  await swipe(320, 70)
  await expect(page.locator('.console')).toBeVisible()
  await swipe(70, 320)
  await expect(page.locator('.phone')).toBeVisible()
  await button(page, 'Send request').tap()
  await expect(page.locator('.console')).toBeVisible()
  await button(page, 'Open menu').tap()
  await button(page, 'Close menu').tap()
  await expect(page.getByRole('dialog')).toBeHidden()
  await expect(button(page, 'Open menu')).toBeFocused()
  await page.close()
})

test('Missing hero art falls back while the demo still works', async ({ page }) => {
  await page.route('**/media/on-air.webp', (route) => route.abort())
  await page.goto('/')
  await expect(page.locator('.studio-scene .signal-art')).toBeVisible()
  await button(page, 'Preview live poll').click()
  await expect(page.locator('.activity-detail')).toContainText('Amapiano')
})

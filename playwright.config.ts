import { defineConfig } from '@playwright/test'

const baseURL = process.env.TEST_URL || 'http://127.0.0.1:3100'

export default defineConfig({
  testDir: './tests',
  timeout: 45000,
  workers: 2,
  use: {
    baseURL,
    channel: process.env.BROWSER_CHANNEL || 'chrome',
    reducedMotion: 'reduce',
    screenshot: 'only-on-failure',
    viewport: { width: 1440, height: 900 },
  },
  webServer: process.env.TEST_URL
    ? undefined
    : {
        command: 'npm run dev -- --hostname 127.0.0.1 --port 3100',
        url: baseURL,
        reuseExistingServer: true,
      },
})

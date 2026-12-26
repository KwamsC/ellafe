import { defineConfig, devices } from '@playwright/test'
import 'dotenv/config'

const baseURL = process.env.E2E_URL || 'http://localhost:3000'

export default defineConfig({
  forbidOnly: !!process.env.CI,
  reporter: [['list'], ['html', { open: 'never' }]],
  testDir: './tests/e2e',
  // The first visit to each page has to wait for the dev server to compile it
  timeout: 90_000,
  expect: { timeout: 15_000 },
  use: {
    baseURL,
    // Uses the installed Chrome, so there is no separate browser to download
    channel: 'chrome',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chrome', use: { ...devices['Desktop Chrome'], channel: 'chrome' } }],
  webServer: { command: 'pnpm dev', reuseExistingServer: true, timeout: 120_000, url: baseURL },
  // The specs share one local database
  workers: 1,
})

import { defineConfig, devices } from '@playwright/test'

// Browser smoke tests against the generated site. Build it first:
// NUXT_APP_BASE_URL=/work-portfolio/ npm run generate
const SITE = 'http://127.0.0.1:4327/work-portfolio/'

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI
    ? [['github'], ['html', { open: 'never' }]]
    : [['list']],
  use: {
    // Tests use relative paths ('./about/') so they stay under the base URL.
    baseURL: SITE,
    contextOptions: { reducedMotion: 'reduce' },
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: 'node scripts/serve-site.mjs 4327',
    url: SITE,
    reuseExistingServer: false,
  },
})

import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: process.env.E2E_BASE_URL ?? 'http://localhost:3000',
    // Lock to JST: the primary audience timezone; a UTC runner masked the
    // local-progress date-validation bug that wiped saved progress in JST.
    timezoneId: 'Asia/Tokyo',
    locale: 'ja-JP',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'mobile',
      use: { ...devices['Pixel 7'] },
    },
  ],
  webServer: {
    command: 'npm run dev',
    // Fake GA4 ID so the consent-gate e2e can observe gtag.js loading;
    // the request itself is intercepted in the spec, no hit leaves CI.
    env: { NEXT_PUBLIC_GA_MEASUREMENT_ID: 'G-TESTFAKE01' },
    url: process.env.E2E_BASE_URL ?? 'http://localhost:3000',
    reuseExistingServer: true,
  },
});

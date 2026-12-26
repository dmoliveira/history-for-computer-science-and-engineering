import { defineConfig } from '@playwright/test'

const mount = '/history-for-computer-science-and-engineering/'
const url = process.env.EPOCH_URL || 'http://127.0.0.1:5296' + mount
export default defineConfig({
  testDir: 'tests/browser',
  testMatch: '**/*.spec.mjs',
  timeout: 60000,
  expect: { timeout: 8000 },
  reporter: 'list',
  preserveOutput: 'failures-only',
  workers: 2,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  use: {
    baseURL: url,
    viewport: { width: 1366, height: 930 },
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    actionTimeout: 10000,
  },
  projects: (process.env.EPOCH_BROWSERS || 'chromium')
    .split(',')
    .map((browserName) => ({ name: browserName, use: { browserName } })),
  webServer: process.env.EPOCH_URL
    ? undefined
    : {
        command: 'npm run preview -- --host 127.0.0.1 --port 5296 --strictPort --base ' + mount,
        url,
        reuseExistingServer: false,
        timeout: 20000,
      },
})

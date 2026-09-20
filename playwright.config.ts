import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  timeout: 30_000,
  use: { baseURL: 'http://127.0.0.1:3100', trace: 'retain-on-failure' },
  projects: [{ name: 'desktop', use: { ...devices['Desktop Chrome'] } }, { name: 'mobile', use: { ...devices['iPhone 13'] } }],
  webServer: { command: 'node ./node_modules/next/dist/bin/next dev -p 3100', url: 'http://127.0.0.1:3100/en', reuseExistingServer: true, timeout: 30_000 },
})

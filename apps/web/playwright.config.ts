import { defineConfig, devices } from '@playwright/test';

/**
 * Browser checks of the built site: run `pnpm test:e2e` (it builds first).
 * Uses the Chromium that @playwright/test 1.63 expects; on a new machine run
 * `pnpm exec playwright install chromium` once.
 */
export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:4329',
    trace: 'off',
  },
  projects: [
    { name: 'phone', use: { ...devices['iPhone 13'], browserName: 'chromium' } },
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } } },
  ],
  webServer: {
    command: 'node scripts/serve-dist.mjs 4329',
    url: 'http://localhost:4329/',
    reuseExistingServer: !process.env.CI,
  },
});

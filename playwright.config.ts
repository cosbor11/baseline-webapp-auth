import { defineConfig, devices } from "@playwright/test";

const authenticatedStorageState = process.env.CLERK_E2E_STORAGE_STATE;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  ...(process.env.CI ? { workers: 1 } : {}),
  reporter: "html",
  use: {
    baseURL: "http://localhost:3100",
    ...(authenticatedStorageState
      ? { storageState: authenticatedStorageState }
      : {}),
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "mobile-chromium",
      use: { ...devices["Pixel 5"] },
    },
  ],
  webServer: {
    command:
      "npm run build && npm run start -- --hostname localhost --port 3100",
    url: "http://localhost:3100/api/health",
    reuseExistingServer: !process.env.CI,
  },
});

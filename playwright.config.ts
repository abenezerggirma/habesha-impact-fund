import { defineConfig, devices } from "@playwright/test";

const PORT = process.env.PORT || 3123;
const baseURL = process.env.BASE_URL || `http://127.0.0.1:${PORT}`;

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "list",
  use: {
    baseURL,
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        ...(process.env.CI ? {} : { channel: "chrome" }),
      },
    },
  ],
  webServer: {
    command: `npm run start -- -H 127.0.0.1 -p ${PORT}`,
    url: baseURL,
    env: { HABESHA_STRIPE_SECRET_KEY: "" }, // the tests expect gifts by email, whatever .env.local says
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
  },
});

import { defineConfig } from "@playwright/test";

// A separate port, so tests never use a dev server connected to the real database.
const url = "http://localhost:5188";

export default defineConfig({
  testDir: "tests",
  testMatch: "*.spec.ts",
  workers: 1,
  use: {
    baseURL: url,
    channel: "chrome",
    // Service workers could hide requests from the tests.
    serviceWorkers: "block",
  },
  webServer: {
    // Vite normally refuses a second server for one project. Skipping that check
    // lets the tests run while `npm run dev` is open.
    command: "npx vite --port 5188 --strictPort --bypass-lock",
    url,
    reuseExistingServer: false,
    // Made-up values that replace the real ones in .env.local.
    env: {
      VITE_FIREBASE_API_KEY: "test-key",
      VITE_FIREBASE_PROJECT_ID: "demo-console-error-helper",
      VITE_FIREBASE_APP_ID: "test-app",
    },
  },
});

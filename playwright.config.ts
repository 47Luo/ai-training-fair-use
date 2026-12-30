import { defineConfig } from "@playwright/test";
const baseURL =
  "http://127.0.0.1:4192" + (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/";
export default defineConfig({
  testMatch: "**/*.pw.ts",
  workers: 1,
  timeout: 120000,
  webServer: {
    command: "node scripts/preview.mjs",
    url: baseURL,
    reuseExistingServer: true,
  },
  use: {
    baseURL,
    channel: process.env.PW_CHANNEL || "chrome",
    viewport: { width: 1360, height: 900 },
  },
});

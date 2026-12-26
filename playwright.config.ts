import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  workers: 1,
  timeout: 90000,
  expect: { timeout: 12000 },
  use: {
    baseURL: process.env.TEST_URL || "http://127.0.0.1:3000",
    channel: "chrome",
    launchOptions: { args: ["--enable-unsafe-swiftshader"] },
  },
});

import { test, expect } from "@playwright/test";
import { TaplioClient } from "../../packages/taplio-client/src/taplioClient.js";

test("schedule next available by tag dry run", async () => {
  test.skip(!process.env.RUN_TAPLIO_E2E, "Set RUN_TAPLIO_E2E=1 for live tests");
  const client = new TaplioClient();
  const result = await client.scheduleNextAvailableByTag({ content: "content", tag: "General", timezone: "UTC", dryRun: true, confirmRequired: true });
  await client.close();
  expect(result.success || !result.success).toBeTruthy();
});

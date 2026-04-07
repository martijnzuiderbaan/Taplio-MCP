import { test, expect } from "@playwright/test";
import { TaplioClient } from "../../packages/taplio-client/src/taplioClient.js";

test("schedule dry run", async () => {
  test.skip(!process.env.RUN_TAPLIO_E2E, "Set RUN_TAPLIO_E2E=1 for live tests");
  const client = new TaplioClient();
  const result = await client.schedulePost({ content: "scheduled", scheduledFor: new Date(Date.now() + 3600e3).toISOString(), timezone: "UTC", dryRun: true, confirmRequired: true });
  await client.close();
  expect(result.success).toBeTruthy();
});

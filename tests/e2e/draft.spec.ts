import { test, expect } from "@playwright/test";
import { TaplioClient } from "../../packages/taplio-client/src/taplioClient.js";

test("draft save dry run", async () => {
  test.skip(!process.env.RUN_TAPLIO_E2E, "Set RUN_TAPLIO_E2E=1 for live tests");
  const client = new TaplioClient();
  const result = await client.saveDraft({ content: "draft", dryRun: true });
  await client.close();
  expect(result.success).toBeTruthy();
});

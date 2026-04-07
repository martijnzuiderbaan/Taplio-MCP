import { test, expect } from "@playwright/test";
import { TaplioClient } from "../../packages/taplio-client/src/taplioClient.js";

test("login/session restore", async () => {
  test.skip(!process.env.RUN_TAPLIO_E2E, "Set RUN_TAPLIO_E2E=1 for live tests");
  const client = new TaplioClient();
  const result = await client.ensureAuthenticatedSession();
  await client.close();
  expect(result.success).toBeTruthy();
});

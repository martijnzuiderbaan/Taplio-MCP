import { TaplioClient } from "../packages/taplio-client/src/taplioClient.js";

const client = new TaplioClient();
try {
  console.log(await client.ensureAuthenticatedSession());
  console.log(await client.gotoComposer());
  console.log(await client.listQueueSlots(5));
  console.log(await client.listScheduledPosts(5));
  console.log(await client.fetchRecentAnalytics(5));
} finally {
  await client.close();
}

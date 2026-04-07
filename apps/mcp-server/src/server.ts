import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { TaplioClient } from "../../../packages/taplio-client/src/taplioClient.js";

const client = new TaplioClient();
const asToolResult = (data: unknown) => ({ content: [{ type: "text" as const, text: JSON.stringify(data) }], structuredContent: data as Record<string, unknown> });

export async function startServer() {
  const server = new McpServer({ name: "taplio-mcp", version: "0.1.0" });

  server.registerTool("taplio.ensure_session", {}, async () => asToolResult(await client.ensureAuthenticatedSession()));
  server.registerTool("taplio.open_composer", {}, async () => asToolResult(await client.gotoComposer()));
  server.registerTool("taplio.save_draft", { inputSchema: { content: z.string(), tag: z.string().optional(), dryRun: z.boolean().default(true) } }, async (args) => asToolResult(await client.saveDraft(args)));
  server.registerTool(
    "taplio.schedule_post",
    { inputSchema: { content: z.string(), scheduledFor: z.string(), timezone: z.string(), tag: z.string().optional(), dryRun: z.boolean().default(true), confirmRequired: z.boolean().default(true) } },
    async (args) => asToolResult(await client.schedulePost(args))
  );
  server.registerTool("taplio.list_scheduled_posts", { inputSchema: { limit: z.number().int().positive().max(200).default(20) } }, async ({ limit }) => asToolResult(await client.listScheduledPosts(limit)));
  server.registerTool("taplio.list_queue_slots", { inputSchema: { limit: z.number().int().positive().max(200).default(20), timezone: z.string().optional() } }, async ({ limit }) => asToolResult(await client.listQueueSlots(limit)));
  server.registerTool("taplio.fetch_recent_analytics", { inputSchema: { limit: z.number().int().positive().max(200).default(10) } }, async ({ limit }) => asToolResult(await client.fetchRecentAnalytics(limit)));
  server.registerTool(
    "taplio.schedule_next_available_by_tag",
    { inputSchema: { content: z.string(), tag: z.string(), timezone: z.string(), dryRun: z.boolean().default(true), confirmRequired: z.boolean().default(true) } },
    async (args) => asToolResult(await client.scheduleNextAvailableByTag(args))
  );
  server.registerTool("taplio.healthcheck", {}, async () =>
    asToolResult({ success: true, version: "0.1.0", environment: process.env.NODE_ENV ?? "development", authState: "unknown", lastSuccessfulRun: new Date().toISOString() })
  );

  const transport = new StdioServerTransport();
  await server.connect(transport);
}

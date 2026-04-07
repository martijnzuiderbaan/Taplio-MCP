import type { Page } from "playwright";
import { TaplioError, ErrorCodes } from "./errors.js";

export async function listScheduledViaNetwork(page: Page, limit = 20) {
  const resp = await page.request.get("https://app.taplio.com/api/scheduled", { params: { limit: String(limit) } });
  if (!resp.ok()) throw new TaplioError("Scheduled posts request failed", ErrorCodes.NETWORK_SCHEMA_DRIFT);
  const json = await resp.json().catch(() => ({}));
  return Array.isArray(json?.items) ? json.items : [];
}

export async function listQueueSlotsViaNetwork(page: Page, limit = 20) {
  const resp = await page.request.get("https://app.taplio.com/api/queue", { params: { limit: String(limit) } });
  if (!resp.ok()) throw new TaplioError("Queue request failed", ErrorCodes.QUEUE_READ_FAILURE);
  const json = await resp.json().catch(() => ({}));
  return Array.isArray(json?.items) ? json.items : [];
}

export async function fetchRecentMetricsViaNetwork(page: Page, limit = 10) {
  const resp = await page.request.get("https://app.taplio.com/api/analytics", { params: { limit: String(limit) } });
  if (!resp.ok()) throw new TaplioError("Analytics request failed", ErrorCodes.NETWORK_SCHEMA_DRIFT);
  const json = await resp.json().catch(() => ({}));
  return Array.isArray(json?.items) ? json.items : [];
}

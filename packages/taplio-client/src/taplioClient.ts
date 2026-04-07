import type { Browser, BrowserContext, Page } from "playwright";
import { createContext, primaryPage, saveStorageState } from "./browser.js";
import { selectors } from "./selectors.js";
import { captureHtml, captureScreenshot } from "./screenshots.js";
import { withFallback } from "./fallback.js";
import { listQueueSlotsViaNetwork, listScheduledViaNetwork, fetchRecentMetricsViaNetwork } from "./network.js";
import { assignTag } from "./tags.js";
import { nextFutureAvailableSlot } from "./queue.js";
import type { AnalyticsItem, ListResponse, QueueSlot, SaveDraftInput, ScheduleNextInput, SchedulePostInput, ScheduledPostItem, SessionResult } from "./types.js";

export class TaplioClient {
  private browser?: Browser;
  private context?: BrowserContext;
  private page?: Page;

  private async boot() {
    if (!this.context) {
      const handle = await createContext();
      this.browser = handle.browser;
      this.context = handle.context;
      this.page = await primaryPage(this.context);
    }
    return this.page!;
  }

  async close() {
    if (this.context) {
      await saveStorageState(this.context);
      await this.context.close();
      await this.browser?.close();
      this.browser = undefined;
      this.context = undefined;
      this.page = undefined;
    }
  }

  async ensureAuthenticatedSession(): Promise<SessionResult> {
    const page = await this.boot();
    const screenshots: string[] = [];
    await page.goto("https://app.taplio.com", { waitUntil: "domcontentloaded" });
    screenshots.push(await captureScreenshot(page, "ensure-session-before"));
    const loginRequired = (await page.locator(selectors.loginForm).count()) > 0;
    const sessionStatus = loginRequired ? "expired" : "active";
    if (!loginRequired) await saveStorageState(this.context!);
    screenshots.push(await captureScreenshot(page, "ensure-session-after"));
    return { success: true, loginRequired, sessionStatus, screenshotPaths: screenshots, notes: [] };
  }

  async gotoComposer() {
    const page = await this.boot();
    const shots = [await captureScreenshot(page, "composer-before")];
    await page.goto("https://app.taplio.com/create", { waitUntil: "domcontentloaded" });
    await page.locator(selectors.composerTextArea).first().waitFor({ timeout: 10000 });
    shots.push(await captureScreenshot(page, "composer-after"));
    return { success: true, executionMode: "dom" as const, screenshotPaths: shots, notes: [] };
  }

  async saveDraft(input: SaveDraftInput) {
    const page = await this.boot();
    await this.gotoComposer();
    const shots: string[] = [await captureScreenshot(page, "draft-before")];
    await page.locator(selectors.composerTextArea).first().fill(input.content);
    const tagStatus = await assignTag(page, input.tag);
    if (!input.dryRun) {
      await page.locator(selectors.draftButton).first().click();
    }
    shots.push(await captureScreenshot(page, "draft-after"));
    return { success: true, executionMode: "dom" as const, draftIdentifier: undefined, tag: input.tag, tagStatus, screenshotPaths: shots, notes: input.dryRun ? ["dry-run: draft action not submitted"] : [] };
  }

  async schedulePost(input: SchedulePostInput) {
    const page = await this.boot();
    await this.gotoComposer();
    const shots: string[] = [await captureScreenshot(page, "schedule-before")];
    await page.locator(selectors.composerTextArea).first().fill(input.content);
    const tagStatus = await assignTag(page, input.tag);
    await page.locator(selectors.scheduleButton).first().click();
    const dt = new Date(input.scheduledFor);
    await page.locator(selectors.dateInput).first().fill(dt.toISOString().slice(0, 10));
    await page.locator(selectors.timeInput).first().fill(dt.toISOString().slice(11, 16));
    const confirmRequired = input.confirmRequired ?? true;
    if (!input.dryRun && !confirmRequired) {
      await page.locator(selectors.confirmScheduleButton).first().click();
    }
    shots.push(await captureScreenshot(page, "schedule-after"));
    return {
      success: true,
      executionMode: "dom" as const,
      scheduledFor: input.scheduledFor,
      visibleScheduledFor: dt.toString(),
      tag: input.tag,
      tagStatus,
      screenshotPaths: shots,
      notes: input.dryRun || confirmRequired ? ["confirmation required; final submit skipped"] : []
    };
  }

  async listScheduledPosts(limit = 20): Promise<ListResponse<ScheduledPostItem>> {
    const page = await this.boot();
    const result = await withFallback(
      async () => await listScheduledViaNetwork(page, limit),
      async () => {
        await page.goto("https://app.taplio.com/scheduled", { waitUntil: "domcontentloaded" });
        const rows = await page.locator(selectors.scheduledListItem).allTextContents();
        return rows.slice(0, limit).map((text) => ({ contentPreview: text }));
      }
    );
    return { success: true, executionMode: result.mode, items: result.value, screenshotPaths: [await captureScreenshot(page, "list-scheduled")], notes: [] };
  }

  async listQueueSlots(limit = 20): Promise<ListResponse<QueueSlot>> {
    const page = await this.boot();
    const result = await withFallback(
      async () => await listQueueSlotsViaNetwork(page, limit),
      async () => {
        await page.goto("https://app.taplio.com/queue", { waitUntil: "domcontentloaded" });
        const rows = await page.locator(selectors.queueSlot).allTextContents();
        return rows.slice(0, limit).map((slot) => ({ slotTime: slot, isAvailable: /available/i.test(slot) }));
      }
    );
    return { success: true, executionMode: result.mode, items: result.value, screenshotPaths: [await captureScreenshot(page, "list-queue")], notes: [] };
  }

  async fetchRecentAnalytics(limit = 10): Promise<ListResponse<AnalyticsItem>> {
    const page = await this.boot();
    const result = await withFallback(
      async () => await fetchRecentMetricsViaNetwork(page, limit),
      async () => {
        await page.goto("https://app.taplio.com/analytics", { waitUntil: "domcontentloaded" });
        const rows = await page.locator(selectors.analyticsCard).allTextContents();
        return rows.slice(0, limit).map((text) => ({ contentPreview: text, views: 0, likes: 0, comments: 0, reposts: 0 }));
      }
    );
    return { success: true, executionMode: result.mode, items: result.value, screenshotPaths: [await captureScreenshot(page, "analytics")], notes: [] };
  }

  async scheduleNextAvailableByTag(input: ScheduleNextInput) {
    const queue = await this.listQueueSlots(50);
    const slot = nextFutureAvailableSlot(queue.items);
    if (!slot) {
      const page = await this.boot();
      const htmlPath = await captureHtml(page, "no-queue-slot");
      return { success: false, executionMode: queue.executionMode, tag: input.tag, tagStatus: "missing" as const, scheduledFor: "", screenshotPaths: queue.screenshotPaths, notes: [`no future slot found`, `html:${htmlPath}`] };
    }
    const scheduled = await this.schedulePost({
      content: input.content,
      scheduledFor: slot.slotTime,
      timezone: input.timezone,
      tag: input.tag,
      dryRun: input.dryRun,
      confirmRequired: input.confirmRequired
    });
    return { ...scheduled, executionMode: queue.executionMode, tag: input.tag, scheduledFor: slot.slotTime };
  }
}

import { chromium, type Browser, type BrowserContext, type Page } from "playwright";
import { config } from "./config.js";
import { ensureSessionDir, sessionExists } from "./session.js";

export interface BrowserHandle {
  browser: Browser;
  context: BrowserContext;
}

export async function createContext(): Promise<BrowserHandle> {
  await ensureSessionDir();
  const hasSession = await sessionExists();
  const browser = await chromium.launch({ headless: config.headless });
  const context = await browser.newContext({
    storageState: hasSession ? config.sessionFile : undefined,
    viewport: { width: 1440, height: 900 }
  });
  return { browser, context };
}

export async function saveStorageState(context: BrowserContext): Promise<void> {
  await ensureSessionDir();
  await context.storageState({ path: config.sessionFile });
}

export async function primaryPage(context: BrowserContext): Promise<Page> {
  return context.pages()[0] ?? (await context.newPage());
}

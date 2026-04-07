import fs from "node:fs/promises";
import path from "node:path";
import type { Page } from "playwright";
import { config } from "./config.js";

export async function captureScreenshot(page: Page, name: string): Promise<string> {
  const dir = path.join(config.artifactsDir, "screenshots");
  await fs.mkdir(dir, { recursive: true });
  const file = path.join(dir, `${Date.now()}-${name}.png`);
  await page.screenshot({ path: file, fullPage: true });
  return file;
}

export async function captureHtml(page: Page, name: string): Promise<string> {
  const dir = path.join(config.artifactsDir, "html");
  await fs.mkdir(dir, { recursive: true });
  const file = path.join(dir, `${Date.now()}-${name}.html`);
  await fs.writeFile(file, await page.content(), "utf8");
  return file;
}

import type { Page } from "playwright";
import { selectors } from "./selectors.js";
import type { TagStatus } from "./types.js";

export async function assignTag(page: Page, tag?: string): Promise<TagStatus> {
  if (!tag) return "not_requested";
  const input = page.locator(selectors.tagInput).first();
  if ((await input.count()) === 0) return "missing";
  await input.fill(tag);
  await input.press("Enter");
  return "found";
}

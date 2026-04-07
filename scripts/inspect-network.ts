import { chromium } from "playwright";

const browser = await chromium.launch({ headless: false });
const context = await browser.newContext();
const page = await context.newPage();

const patterns = ["scheduled", "queue", "analytics"];
const captures: Array<Record<string, string>> = [];

page.on("response", async (resp) => {
  const url = resp.url();
  if (!patterns.some((p) => url.includes(p))) return;
  captures.push({
    method: resp.request().method(),
    url,
    status: String(resp.status()),
    contentType: resp.headers()["content-type"] ?? "unknown"
  });
});

await page.goto("https://app.taplio.com", { waitUntil: "domcontentloaded" });
console.log("Log in manually, then press Ctrl+C when done inspecting network.");
setInterval(() => {
  if (captures.length) {
    console.log(JSON.stringify(captures.splice(0), null, 2));
  }
}, 4000);

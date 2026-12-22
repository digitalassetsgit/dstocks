// Renders the brand board to an exact 1920x1440 PNG with the project's installed Playwright.
// Run: node brand/render.mjs
import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const source = resolve("brand/dstocks-brand-kit.html");
const output = resolve("brand/dstocks-brand-kit.png");

const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({
  viewport: { width: 1920, height: 1440 },
  deviceScaleFactor: 1,
});
await page.goto(pathToFileURL(source).href, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.locator(".imgwrap img").waitFor({ state: "visible" });
await page.waitForTimeout(300);

const report = await page.evaluate(() => {
  const panels = [...document.querySelectorAll(".p")];
  return {
    fonts: {
      interTight: document.fonts.check('600 100px "Inter Tight"'),
      mono: document.fonts.check('400 12px "JetBrains Mono"'),
    },
    viewport: [innerWidth, innerHeight],
    board: [document.querySelector(".board").offsetWidth, document.querySelector(".board").offsetHeight],
    scroll: [document.documentElement.scrollWidth, document.documentElement.scrollHeight],
    overflow: panels
      .filter((p) => p.scrollHeight > p.clientHeight + 1)
      .map((p) => ({ panel: p.className, scrollHeight: p.scrollHeight, clientHeight: p.clientHeight })),
  };
});
console.log(JSON.stringify(report));

await page.screenshot({ path: output, fullPage: false });
await browser.close();

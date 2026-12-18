// Capture the page at every step (0 = broken … 6 = every fix on) at 2x, desktop 1440×900, + the box of every [data-ui] element (and "<name>~": the box of its contents).
// usage: node capture.mjs <outDir> [baseUrl]
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = process.argv[2] ?? "shots";
const base = process.argv[3] ?? "http://localhost:5186/";
const STEPS = [0, 1, 2, 3, 4, 5, 6];
const VIEWS = { desk: { width: 1440, height: 900 } };

mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const boxes = {};
for (const s of STEPS) {
  for (const [v, vp] of Object.entries(VIEWS)) {
    const page = await browser.newPage({ viewport: vp, deviceScaleFactor: 2 });
    await page.goto(`${base}?step=${s}`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);
    const name = `step${s}-${v}`;
    boxes[name] = await page.evaluate(() => {
      const r = {};
      for (const el of document.querySelectorAll("[data-ui]")) {
        const b = el.getBoundingClientRect();
        r[el.getAttribute("data-ui")] = [Math.round(b.x), Math.round(b.y), Math.round(b.width), Math.round(b.height)];
        // where the ink actually is (centred text sits inside a full-width box): "<name>~"
        const range = document.createRange();
        range.selectNodeContents(el);
        const t = range.getBoundingClientRect();
        r[el.getAttribute("data-ui") + "~"] = [Math.round(t.x), Math.round(t.y), Math.round(t.width), Math.round(t.height)];
      }
      r.__size = [innerWidth, innerHeight, document.documentElement.scrollHeight];
      return r;
    });
    await page.screenshot({ path: join(out, `${name}.png`) });
    await page.close();
    console.log("✓", name);
  }
}
writeFileSync(join(out, "boxes.json"), JSON.stringify(boxes, null, 1));
await browser.close();

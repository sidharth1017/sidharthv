import { chromium } from "playwright";
import path from "path";

const dir = path.resolve("assets/img/portfolio/dailyobjects");

async function scrollToLoad(page) {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let y = 0;
      const step = 500;
      const id = setInterval(() => {
        y += step;
        window.scrollTo(0, y);
        if (y >= document.body.scrollHeight) {
          clearInterval(id);
          window.scrollTo(0, 0);
          resolve();
        }
      }, 180);
    });
  });
  await page.waitForTimeout(2500);
}

const launchOpts = { channel: "chrome", headless: true };
const browser = await chromium.launch(launchOpts).catch(() => chromium.launch());
const page = await browser.newPage({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 2,
});

await page.goto("https://www.dailyobjects.com/", {
  waitUntil: "domcontentloaded",
  timeout: 120000,
});
await page.waitForTimeout(5000);
await scrollToLoad(page);

await page.screenshot({ path: path.join(dir, "home.png"), fullPage: false });

await page.evaluate(() => window.scrollTo({ top: 1100, behavior: "instant" }));
await page.waitForTimeout(2500);
await page.screenshot({ path: path.join(dir, "categories.png"), fullPage: false });

await page.evaluate(async () => {
  await new Promise((resolve) => {
    let y = 0;
    const id = setInterval(() => {
      y += 500;
      window.scrollTo(0, y);
      if (y >= document.body.scrollHeight) {
        clearInterval(id);
        resolve();
      }
    }, 180);
  });
});
await page.waitForTimeout(2000);
const featured = page.getByText("FEATURED IN", { exact: false }).first();
await featured.scrollIntoViewIfNeeded();
await page.waitForTimeout(2000);
const top = await featured.evaluate((el) => window.scrollY + el.getBoundingClientRect().top - 40);
await page.evaluate((y) => window.scrollTo(0, y), top);
await page.waitForTimeout(1500);
await page.screenshot({
  path: path.join(dir, "featured.png"),
  clip: { x: 0, y: 0, width: 1440, height: 700 },
});

await browser.close();
console.log("dailyobjects captures done");
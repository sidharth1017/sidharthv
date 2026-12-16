import { chromium } from "playwright";
import { mkdir } from "fs/promises";
import path from "path";

const root = path.resolve("assets/img/portfolio");

const sites = [
  {
    id: "studentpeeps",
    url: "https://studentpeeps.club/",
    shots: [
      { name: "home.png", fullPage: false },
      { name: "home-full.png", fullPage: true },
    ],
  },
  {
    id: "truto",
    url: "https://truto.one/",
    shots: [
      { name: "home.png", fullPage: false },
      { name: "home-full.png", fullPage: true },
    ],
  },
  {
    id: "dailyobjects",
    url: "https://www.dailyobjects.com/",
    shots: [
      { name: "home.png", fullPage: false },
      { name: "home-full.png", fullPage: true },
    ],
  },
  {
    id: "thevcproject",
    url: "https://thevcproject.in/",
    shots: [
      { name: "home.png", fullPage: false },
      { name: "home-full.png", fullPage: true },
    ],
  },
];

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 2,
});

for (const site of sites) {
  const dir = path.join(root, site.id);
  await mkdir(dir, { recursive: true });
  const page = await context.newPage();
  try {
    await page.goto(site.url, {
      waitUntil: "domcontentloaded",
      timeout: 120000,
    });
    await page.waitForTimeout(5000);
    for (const shot of site.shots) {
      await page.screenshot({
        path: path.join(dir, shot.name),
        fullPage: shot.fullPage,
      });
      console.log("saved", site.id, shot.name);
    }
  } catch (e) {
    console.error("failed", site.id, e.message);
  } finally {
    await page.close();
  }
}

await browser.close();
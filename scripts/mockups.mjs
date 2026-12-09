// Generates realistic device mockup images from the live site.
// Every image shows a DIFFERENT screen so no two mockups look alike.
// Usage: node scripts/mockups.mjs  (dev server must be running on :3000)
import fs from "node:fs";
import puppeteer from "puppeteer-core";
import sharp from "sharp";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";

const candidates = [
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
];
const browserPath = candidates.find((p) => fs.existsSync(p));
if (!browserPath) {
  console.error("No Edge or Chrome found. Install a Chromium browser first.");
  process.exit(1);
}
console.log("Using browser:", browserPath);

function roundedRect(w, h, r) {
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="${w}" height="${h}" rx="${r}" ry="${r}" fill="white"/></svg>`;
}

async function screenshot(page, url, w, h, dsf, selector, out) {
  await page.setViewport({ width: w, height: h, deviceScaleFactor: dsf });
  await page.goto(url, { waitUntil: "networkidle0", timeout: 120000 });
  await page.addStyleTag({ content: "::-webkit-scrollbar{display:none} html{scrollbar-width:none} body{overflow-x:hidden}" });
  await page.evaluate(() => document.fonts.ready);
  await new Promise((r) => setTimeout(r, 2500)); // let live data fetch settle
  let scrollInfo = "top";
  if (selector) {
    scrollInfo = await page.evaluate((sel) => {
      document.documentElement.style.scrollBehavior = "auto";
      const el = document.querySelector(sel);
      if (!el) return "NOT FOUND: " + sel;
      el.scrollIntoView({ block: "start" });
      window.scrollBy(0, -80);
      return "scrolled to y=" + Math.round(window.scrollY);
    }, selector);
    await new Promise((r) => setTimeout(r, 1500));
  }
  await page.screenshot({ path: out });
  console.log("saved", out, "|", scrollInfo);
}

async function deviceFrame({ src, innerW, pad, radius, out }) {
  const meta = await sharp(src).metadata();
  const innerH = Math.round((meta.height / meta.width) * innerW);
  const w = innerW + pad * 2;
  const h = innerH + pad * 2;
  const screen = await sharp(src)
    .resize(innerW, innerH)
    .composite([{ input: Buffer.from(roundedRect(innerW, innerH, radius - pad)), blend: "dest-in" }])
    .png()
    .toBuffer();
  await sharp({
    create: { width: w, height: h, channels: 4, background: { r: 30, g: 33, b: 41, alpha: 1 } },
  })
    .composite([{ input: Buffer.from(roundedRect(w, h, radius)), blend: "dest-in" }])
    .composite([{ input: screen, left: pad, top: pad }])
    .webp({ quality: 92 })
    .toFile(out);
  console.log("framed", out, `${w}x${h}`);
  return { w, h };
}

async function browserFrame({ src, innerW, out }) {
  const meta = await sharp(src).metadata();
  const innerH = Math.round((meta.height / meta.width) * innerW);
  const barH = 40;
  const w = innerW;
  const h = innerH + barH;
  const screen = await sharp(src).resize(innerW, innerH).png().toBuffer();
  const bar = `<svg width="${innerW}" height="${barH}" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#232732"/><circle cx="20" cy="20" r="6" fill="#f87171"/><circle cx="42" cy="20" r="6" fill="#fbbf24"/><circle cx="64" cy="20" r="6" fill="#34d399"/></svg>`;
  await sharp({
    create: { width: w, height: h, channels: 4, background: { r: 34, g: 38, b: 48, alpha: 1 } },
  })
    .composite([{ input: Buffer.from(roundedRect(w, h, 14)), blend: "dest-in" }])
    .composite([{ input: Buffer.from(bar), top: 0, left: 0 }])
    .composite([{ input: screen, top: barH, left: 0 }])
    .webp({ quality: 92 })
    .toFile(out);
  console.log("framed", out, `${w}x${h}`);
  return { w, h };
}

const browser = await puppeteer.launch({ executablePath: browserPath, headless: true, args: ["--no-sandbox"] });
const page = await browser.newPage();

// Every shot shows a different screen:
// Phone: FAQ accordion (app like list)
await screenshot(page, `${BASE}/`, 390, 844, 2, "#faq", "public/mockups/screen-phone.webp");
// Tablet: landscape mode (1180x820), live market data dashboard
await screenshot(page, `${BASE}/`, 1180, 820, 2, "#live-market-data", "public/mockups/screen-tablet.webp");
// Platform page: tools grid with icons
await screenshot(page, `${BASE}/ai-trading-platform/`, 1280, 800, 2, "#tools", "public/mockups/screen-platform.webp");
// Signup form
await screenshot(page, `${BASE}/signup/`, 1280, 800, 2, null, "public/mockups/screen-signup.webp");
// Home: trader reviews with stars and avatars
await screenshot(page, `${BASE}/`, 1280, 800, 2, "#reviews", "public/mockups/screen-home.webp");

await browser.close();

const dims = {};
dims.phone = await deviceFrame({ src: "public/mockups/screen-phone.webp", innerW: 380, pad: 14, radius: 60, out: "public/mockups/phone-home-v2.webp" });
dims.tablet = await deviceFrame({ src: "public/mockups/screen-tablet.webp", innerW: 760, pad: 18, radius: 32, out: "public/mockups/tablet-home-v3.webp" });
dims.platform = await browserFrame({ src: "public/mockups/screen-platform.webp", innerW: 720, out: "public/mockups/desktop-platform-v2.webp" });
dims.signup = await browserFrame({ src: "public/mockups/screen-signup.webp", innerW: 720, out: "public/mockups/desktop-signup-v2.webp" });
dims.home = await browserFrame({ src: "public/mockups/screen-home.webp", innerW: 720, out: "public/mockups/desktop-home-v2.webp" });

console.log("DIMS", JSON.stringify(dims));
console.log("done");

// Draws site/public/social.png, the picture shown when someone shares a link.
import { readFile } from "node:fs/promises";
import { chromium } from "playwright-core";

const here = (p) => new URL(`../site/public/${p}`, import.meta.url);
const still = (await readFile(here("scenes/coast-evening-still.png"))).toString("base64");
const face = (await readFile(here("favicon.svg"), "utf8")).replace(/width="64" height="64"/, 'width="176" height="176"');
const font = (await readFile(new URL("../node_modules/@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2", import.meta.url))).toString("base64");
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(`<style>@font-face{font-family:F;src:url(data:font/woff2;base64,${font});font-weight:300 900}*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;font-family:F;color:#f0f0f2;background:#101011;position:relative;overflow:hidden}
img{position:absolute;left:0;top:-50px;width:1200px;height:450px;image-rendering:pixelated}
main{position:absolute;left:70px;right:70px;bottom:0;height:268px;background:#101011;border-radius:26px 26px 0 0;padding:44px 52px}
svg{position:absolute;left:76px;bottom:260px}h1{font-size:64px;line-height:1.04;letter-spacing:-.02em;font-weight:650}p{margin-top:16px;font-size:30px;color:#a6a6ae}</style>
<img src="data:image/png;base64,${still}"><main><h1>Follow the side question.<br>Keep your place.</h1><p>Goober, a free Mac app for working with AI agents</p></main>${face}`);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: here("social.png").pathname });
await browser.close();

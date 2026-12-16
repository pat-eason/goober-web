// Makes every screenshot on the site. Nothing here is edited by hand.
//
//   GOOBER_SCREENS=/path/to/screens pnpm shots            all of them
//   GOOBER_SCREENS=/path/to/screens pnpm shots search     only names that contain "search"
//
// GOOBER_SCREENS is a folder of Goober screens as HTML. Until the app can be
// installed that is its design; afterwards, point this at the running app.
import { createServer } from "node:http";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { join, normalize } from "node:path";
import process from "node:process";
import { chromium } from "playwright-core";
import { shots } from "./list.mjs";

const root = process.env.GOOBER_SCREENS;
if (!root) {
  console.error("Set GOOBER_SCREENS to the folder that holds the screens.");
  process.exit(1);
}
const out = new URL("../site/public/shots/", import.meta.url);
const only = process.argv[2];

const types = { html: "text/html", js: "text/javascript", json: "application/json", png: "image/png" };
const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname));
  try {
    const body = await readFile(join(root, path));
    res.writeHead(200, { "content-type": types[path.split(".").pop()] ?? "image/png" }).end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((done) => server.listen(0, "127.0.0.1", done));
const base = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch({ channel: "chrome" });
await mkdir(out, { recursive: true });
const sizes = {};
const missed = [];

for (const shot of shots) {
  if (only && !shot.name.includes(only)) continue;
  const width = shot.width ?? 1440;
  const page = await browser.newPage({ viewport: { width, height: shot.height ?? 920 }, deviceScaleFactor: 2, reducedMotion: "reduce" });
  page.setDefaultTimeout(1500);
  await page.goto(`${base}/${shot.screen}.dc.html`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(onlyVersionOne);
  for (const step of shot.before ?? []) {
    await step(page);
    await page.evaluate(onlyVersionOne);
  }
  await page.evaluate(() => {
    for (const a of document.getAnimations()) {
      try { a.finish(); } catch { a.cancel(); }
    }
  });

  const marks = [];
  for (const mark of shot.marks ?? []) {
    const box = await union(page, mark.at);
    if (!box) {
      missed.push(`${shot.name}: nothing matches callout ${marks.length + 1}`);
      continue;
    }
    marks.push({ ...box, pad: mark.pad ?? 6, side: mark.side ?? "tl" });
  }
  if (marks.length) await page.evaluate(draw, marks);

  let clip = { x: 0, y: 0, width, height: shot.height ?? 920 };
  if (shot.clip) {
    const b = await union(page, shot.clip);
    const pad = shot.clipPad ?? 24;
    const x = Math.max(0, b.x - pad), y = Math.max(0, b.y - (shot.clipTop ?? pad));
    clip = { x, y, width: Math.min(width, b.x + b.width + pad) - x, height: Math.min(shot.height ?? 920, b.y + b.height + (shot.clipBottom ?? pad)) - y };
  }
  const cdp = await page.context().newCDPSession(page);
  const { data } = await cdp.send("Page.captureScreenshot", { format: "webp", quality: 86, clip: { ...clip, scale: shot.scale ?? 1 } });
  await writeFile(new URL(`${shot.name}.webp`, out), Buffer.from(data, "base64"));
  sizes[shot.name] = [Math.round(clip.width), Math.round(clip.height)];
  console.log(shot.name.padEnd(24), `${Math.round(clip.width)} x ${Math.round(clip.height)}`, `${Math.round(data.length * 0.75 / 1024)} KB`);
  await page.close();
}
await browser.close();
server.close();

// Width and height for every picture, so pages never jump while they load.
const file = new URL("../site/.vitepress/theme/shots.json", import.meta.url);
const known = await readFile(file, "utf8").then(JSON.parse).catch(() => ({}));
await writeFile(file, JSON.stringify(only ? { ...known, ...sizes } : sizes, null, 1) + "\n");

if (missed.length) {
  console.error(missed.join("\n"));
  process.exitCode = 1;
}

async function union(page, at) {
  const list = [];
  for (const find of Array.isArray(at) ? at : [at]) {
    const b = await (typeof find === "string" ? page.locator(find) : find(page)).first().boundingBox().catch(() => null);
    if (b) list.push(b);
  }
  if (!list.length) return null;
  const x = Math.min(...list.map((b) => b.x)), y = Math.min(...list.map((b) => b.y));
  return { x, y, width: Math.max(...list.map((b) => b.x + b.width)) - x, height: Math.max(...list.map((b) => b.y + b.height)) - y };
}

// The screens also show things planned for later versions. Take those out, so
// no picture on the site promises something version one does not have.
function onlyVersionOne() {
  for (const href of ["Factory", "Usage"]) document.querySelectorAll(`a[href="${href}.dc.html"]`).forEach((a) => a.remove());
  for (const name of ["Claude plan", "Codex plan", "Linear", "GitHub"]) {
    document.querySelectorAll("footer span").forEach((s) => {
      if (s.firstElementChild?.textContent === name) s.remove();
    });
  }
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const swap = { opencode: "Claude Code", pi: "Claude Code", Codex: "Claude Code", "For chat agents and Linear. Coding tools use their own sign-in.": "For chat agents. Coding tools use their own sign-in." };
  while (walk.nextNode()) {
    const t = walk.currentNode.nodeValue.trim();
    if (t === "pull request opened") walk.currentNode.nodeValue = "tests pass";
    else if (t in swap && !walk.currentNode.parentElement.closest("button,a,[data-keep]")) walk.currentNode.nodeValue = swap[t];
  }
}

// Outlines each part, dims the rest, and numbers the parts.
function draw(marks) {
  const w = innerWidth, h = innerHeight, ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("style", "position:fixed;inset:0;width:100vw;height:100vh;z-index:99999;font:700 17px Figtree");
  const box = marks.map((m) => ({ x: Math.max(3, m.x - m.pad), y: Math.max(3, m.y - m.pad), r: Math.min(w - 3, m.x + m.width + m.pad), b: Math.min(h - 3, m.y + m.height + m.pad), side: m.side }));
  const hole = (b) => `M${b.x + 9} ${b.y}H${b.r - 9}a9 9 0 0 1 9 9V${b.b - 9}a9 9 0 0 1-9 9H${b.x + 9}a9 9 0 0 1-9-9V${b.y + 9}a9 9 0 0 1 9-9z`;
  const add = (tag, attrs, text) => {
    const el = document.createElementNS(ns, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    if (text) el.textContent = text;
    svg.append(el);
  };
  const mask = document.createElementNS(ns, "mask");
  mask.id = "holes";
  mask.innerHTML = `<rect width="${w}" height="${h}" fill="#fff"/>` + box.map((b) => `<path d="${hole(b)}" fill="#000"/>`).join("");
  svg.append(mask);
  add("rect", { width: w, height: h, fill: "#060608", opacity: ".6", mask: "url(#holes)" });
  box.forEach((b) => add("path", { d: hole(b), fill: "none", stroke: "#f4f4f5", "stroke-width": 2 }));
  box.forEach((b, i) => {
    // just outside the corner, so a number never covers the first letter of a label
    const cx = Math.min(w - 17, Math.max(17, b.side.includes("r") ? b.r + 8 : b.side.includes("c") ? (b.x + b.r) / 2 : b.x - 8));
    const cy = Math.min(h - 17, Math.max(17, b.side.includes("b") ? b.b + 8 : b.y - 8));
    add("circle", { cx, cy, r: 15, fill: "#f4f4f5", stroke: "#101011", "stroke-width": 3 });
    add("text", { x: cx, y: cy + 6, "text-anchor": "middle", fill: "#141415" }, String(i + 1));
  });
  document.body.append(svg);
}

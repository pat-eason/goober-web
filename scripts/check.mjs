// Checks the built site: run `pnpm build` first.
//   links and pictures exist, every picture has words, nothing is unused,
//   no page throws, overflows or fails axe, on a desktop and a phone, in a dark and a light palette.
import { createServer } from "node:http";
import { readFile, readdir, stat } from "node:fs/promises";
import { createRequire } from "node:module";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import process from "node:process";
import { chromium } from "playwright-core";

const dist = fileURLToPath(new URL("../site/.vitepress/dist/", import.meta.url));
const base = process.env.GOOBER_WEB_URL ? new URL(process.env.GOOBER_WEB_URL.replace(/\/*$/, "/")).pathname : "/";
const problems = [];
const exists = (p) => stat(p).then((s) => s.isFile(), () => false);
const find = async (path) => {
  for (const p of [path, `${path}.html`, join(path, "index.html")]) if (await exists(join(dist, p))) return p;
};

const files = (await readdir(dist, { recursive: true, withFileTypes: true })).filter((f) => f.isFile()).map((f) => relative(dist, join(f.parentPath, f.name)));
const pages = files.filter((f) => f.endsWith(".html"));
const used = new Set();
const ids = {};
for (const page of pages) ids[page] = new Set([...(await readFile(join(dist, page), "utf8")).matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
for (const page of pages) {
  const html = await readFile(join(dist, page), "utf8");
  for (const [, raw] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url = new URL(raw.replaceAll("&amp;", "&"), `http://x${base}${page}`);
    if (url.host !== "x") continue;
    if (!url.pathname.startsWith(base)) { problems.push(`${page}: ${raw} is outside ${base}`); continue; }
    const target = await find(decodeURIComponent(url.pathname.slice(base.length)) || "index.html");
    if (!target) problems.push(`${page}: ${raw} leads nowhere`);
    else {
      used.add(target);
      if (url.hash && target.endsWith(".html") && !ids[target].has(decodeURIComponent(url.hash.slice(1)))) problems.push(`${page}: ${raw} has no such heading`);
    }
  }
  if (page !== "404.html" && !/<meta name="description" content="[^"]{40,}/.test(html)) problems.push(`${page}: needs a description`);
}
for (const f of files) if (f.startsWith("shots/") && !used.has(f)) problems.push(`${f} isn't used on any page`);
for (const f of files) if (/\/Users\/|127\.0\.0\.1/.test(/\.(html|js|css|txt)$/.test(f) ? await readFile(join(dist, f), "utf8") : "")) problems.push(`${f} mentions a local path`);

const types = { html: "text/html", js: "text/javascript", css: "text/css", svg: "image/svg+xml", webp: "image/webp", png: "image/png", woff2: "font/woff2", json: "application/json" };
const server = createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const hit = path.startsWith(base) && (await find(path.slice(base.length) || "index.html"));
  const file = hit || "404.html";
  res.writeHead(hit ? 200 : 404, { "content-type": types[file.split(".").pop()] ?? "text/plain" }).end(await readFile(join(dist, file)));
});
await new Promise((done) => server.listen(0, "127.0.0.1", done));
const root = `http://127.0.0.1:${server.address().port}${base}`;
const axe = await readFile(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");
const browser = await chromium.launch({ channel: "chrome" });
for (const [width, height, look] of [[1440, 900, "charcoal"], [390, 844, "paper"]]) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: "reduce", bypassCSP: true });
  await context.addInitScript((l) => localStorage.setItem("goober-look", l), look);
  for (const file of pages) {
    const page = await context.newPage();
    const where = `${file} at ${width} in ${look}`;
    page.on("pageerror", (e) => problems.push(`${where}: ${e.message}`));
    page.on("console", (m) => m.type() === "error" && !/404/.test(file) && problems.push(`${where}: ${m.text()}`));
    await page.goto(root + file.replace(/(index)?\.html$/, ""), { waitUntil: "networkidle" });
    const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (over > 1) problems.push(`${where}: ${over}px wider than the screen`);
    await page.evaluate(axe);
    const { violations } = await page.evaluate(() => axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21aa", "best-practice"] }));
    for (const v of violations) problems.push(`${where}: ${v.impact} ${v.id}: ${v.help} (${v.nodes.length}) ${v.nodes[0].target}`);
    await page.close();
  }
  await context.close();
}
await browser.close();
server.close();

console.log(`${pages.length} pages checked`);
if (problems.length) {
  console.error([...new Set(problems)].join("\n"));
  process.exit(1);
}
console.log("no problems");

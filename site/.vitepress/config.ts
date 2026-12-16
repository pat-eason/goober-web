import process from "node:process";
import { defineConfig, type HeadConfig } from "vitepress";

// GOOBER_WEB_URL is the full address the site is served from, for example
// https://pat-eason.github.io/goober-web/. Without it the site still builds and
// works from "/", but leaves out the tags that need a full address.
const site = process.env["GOOBER_WEB_URL"]?.replace(/\/*$/, "/");
const base = site ? new URL(site).pathname : "/";

const title = "Goober";
const description = "A free, open-source Mac app for working with AI agents. Talk an idea through, branch off when a question comes up, and hand the plan over to be built.";

export default defineConfig({
  base,
  title,
  titleTemplate: ":title | Goober",
  description,
  lang: "en-GB",
  cleanUrls: true,
  appearance: "force-dark",
  sitemap: site ? { hostname: site } : undefined,
  head: [
    ["link", { rel: "icon", type: "image/svg+xml", href: `${base}favicon.svg` }],
    ["meta", { name: "theme-color", content: "#101011" }],
    // Puts back the palette a visitor picked on the homepage before anything is drawn.
    ["script", {}, `try{var l=localStorage.getItem("goober-look");if(l)document.documentElement.dataset.look=l}catch(e){}`],
  ],
  transformPageData(page) {
    const path = page.relativePath.replace(/(^|\/)index\.md$/, "$1").replace(/\.md$/, "");
    const name = page.frontmatter["title"] ?? page.title;
    const head: HeadConfig[] = [
      ["meta", { property: "og:type", content: "website" }],
      ["meta", { property: "og:site_name", content: title }],
      ["meta", { property: "og:title", content: name || title }],
      ["meta", { property: "og:description", content: page.description || description }],
    ];
    if (site) {
      head.push(["link", { rel: "canonical", href: new URL(path, site).href }], ["meta", { property: "og:url", content: new URL(path, site).href }], ["meta", { property: "og:image", content: new URL("social.png", site).href }], ["meta", { property: "og:image:alt", content: "A peanut in a conductor's cap beside the word Goober, over a pixel-art railway at sunset" }], ["meta", { name: "twitter:card", content: "summary_large_image" }]);
    }
    page.frontmatter["head"] = [...(page.frontmatter["head"] ?? []), ...head];
  },
  themeConfig: {
    siteTitle: "Goober",
    search: { provider: "local" },
    outline: { level: [2, 3] },
    nav: [
      { text: "Docs", link: "/docs/", activeMatch: "^/docs/" },
      { text: "What's coming", link: "/docs/reference/coming" },
    ],
    sidebar: {
      "/docs/": [
        {
          text: "Getting started",
          items: [
            { text: "What Goober is", link: "/docs/" },
            { text: "Install", link: "/docs/start/install" },
            { text: "First run", link: "/docs/start/first-run" },
            { text: "Your first session", link: "/docs/start/first-session" },
            { text: "A tour of the window", link: "/docs/start/window" },
          ],
        },
        {
          text: "The ideas",
          items: [
            { text: "Channels, projects, sessions", link: "/docs/ideas/places" },
            { text: "Context threads", link: "/docs/ideas/threads" },
            { text: "Workspaces", link: "/docs/ideas/workspaces" },
            { text: "What it costs", link: "/docs/ideas/costs" },
          ],
        },
        {
          text: "Using Goober",
          items: [
            { text: "Agents", link: "/docs/using/agents" },
            { text: "Sessions and threads", link: "/docs/using/sessions" },
            { text: "Tasks", link: "/docs/using/tasks" },
            { text: "Hand over and build", link: "/docs/using/build" },
            { text: "Mission Control", link: "/docs/using/mission-control" },
            { text: "Files and comments", link: "/docs/using/files" },
            { text: "Projects", link: "/docs/using/projects" },
            { text: "Search", link: "/docs/using/search" },
            { text: "The assistant", link: "/docs/using/assistant" },
            { text: "Connect your own tools", link: "/docs/using/connect" },
            { text: "Settings", link: "/docs/using/settings" },
          ],
        },
        {
          text: "Reference",
          items: [
            { text: "Keyboard shortcuts", link: "/docs/reference/shortcuts" },
            { text: "Files and storage", link: "/docs/reference/storage" },
            { text: "Privacy and safety", link: "/docs/reference/safety" },
            { text: "Troubleshooting", link: "/docs/reference/troubleshooting" },
            { text: "What's coming", link: "/docs/reference/coming" },
          ],
        },
      ],
    },
    socialLinks: [{ icon: "github", link: "https://github.com/pat-eason/goober" }],
    editLink: { pattern: "https://github.com/pat-eason/goober-web/edit/main/site/:path", text: "Fix something on this page" },
  },
});

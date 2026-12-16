# goober-web

The website and manual for [Goober](https://github.com/pat-eason/goober), a free, open-source Mac app for working with AI agents. It's a static site built with [VitePress](https://vitepress.dev).

```bash
pnpm install
pnpm dev          # http://localhost:5190, reloads as you edit
pnpm build        # writes site/.vitepress/dist
pnpm preview      # serves that build
pnpm check        # tests that build, needs Google Chrome
```

`pnpm check` fails on a dead link or heading, a missing or unused picture, a page without a description, anything wider than the screen, an error in the browser, or an accessibility problem. It opens every page on a desktop and a phone, in a dark and a light palette.

## Where things are

| Path | What |
| --- | --- |
| `site/index.md` | The homepage. Its parts are in `site/.vitepress/theme/components` |
| `site/docs/` | The manual, one Markdown file per page |
| `site/.vitepress/config.ts` | Sidebar, navigation and page details |
| `site/.vitepress/theme/style.css` | The palettes and everything that isn't one component |
| `capture/` | Makes the screenshots and the social picture |

## Keep it true

Goober isn't out yet. The docs describe version one as it's designed, and every docs page says so at the top. When you write:

- Only describe what's in version one. Later things go on **What's coming**, and nowhere else.
- When a part ships, check its page against the real app and take new pictures.
- When version one is out, remove the notice in `Layout.vue`, update **Install**, and change the homepage's buttons and first question.

## Writing pages

- Start with what the reader wants to do. Number the steps and name each button exactly as the app does.
- Plain words first. Put details for experts in a `::: details` block.
- Show keys with `<kbd>`, and say "click" for buttons.
- Every page needs a `description`. It's what search engines and shared links show.

## Pictures

Pictures are made by a script and never edited by hand. `capture/list.mjs` has one entry per picture: which screen, what to number, and what to crop to.

```bash
GOOBER_SCREENS=/path/to/screens pnpm shots          # all of them
GOOBER_SCREENS=/path/to/screens pnpm shots search   # only names containing "search"
pnpm social                                         # the picture for shared links
```

`GOOBER_SCREENS` is a folder with Goober's screens as HTML. The script takes out anything planned for a later version. Once the app can be installed, point it at the app.

Small crops look soft on a sharp screen, so give them `scale: 2` in the list.

Use a picture with `<Shot name="thread" alt="What it shows" />`, then list its numbers right underneath:

```md
<div class="callouts">

1. **The map** shows every thread.
2. **Branch** starts one from this message.

</div>
```

## Publishing

`.github/workflows/publish.yml` builds, checks and publishes to GitHub Pages. It runs only when you start it, from the **Actions** tab. Before the first time, choose **Settings › Pages › Source: GitHub Actions**.

To host it somewhere else, set `GOOBER_WEB_URL` to the full address when you build. Without it, the site works but leaves out the sitemap and the tags that need a full address.

## Fonts

Figtree and JetBrains Mono are served from this site, under the SIL Open Font License 1.1.

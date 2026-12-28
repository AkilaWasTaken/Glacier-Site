<p align="center">
  <img src="./public/apple-touch-icon.png" alt="Glacier" width="120" />
</p>

<h1 align="center">Glacier</h1>

<p align="center">
  The studio site and documentation for Glacier Labs.
  <br />
  <a href="https://glacierlabs.dev"><strong>glacierlabs.dev</strong></a>
  ·
  <a href="https://discord.glacierlabs.dev"><strong>Join our Discord</strong></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Astro-A0B4C8?style=flat-square&logo=astro&logoColor=white" alt="Astro" />
  <img src="https://img.shields.io/badge/TypeScript-647F9C?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/three.js-25374D?style=flat-square&logo=threedotjs&logoColor=white" alt="three.js" />
</p>

---

## Getting started

You need Node.js 22.23 or newer.

```bash
npm install
npm run dev
```

Open [localhost:4321](http://localhost:4321) to preview the site. Pages reload as you edit.

| Command | What it does |
| :--- | :--- |
| `npm run dev` | Local preview with live reload |
| `npm run check` | Type-checks the config, pages and docs |
| `npm run build` | Runs the check, then writes the static site to `dist/` |
| `npm run preview` | Serves the built `dist/` folder |

## Configuration

Almost everything lives in three places.

| What | Where |
| :--- | :--- |
| Studio name, URL, Discord link, every headline and paragraph, nav, footer and docs landing | `site.config.ts` |
| Each plugin's name, version, summary, highlights, stats, modules and console mockup | `src/content/plugins/<id>.yaml` |
| Documentation pages | `src/content/docs/<id>/*.md` |

`site.config.ts` is typed, so your editor autocompletes every field and the build fails if one is missing.

### Domain

Set `studio.url` to the real domain before deploying. Link previews, the sitemap, `robots.txt` and canonical URLs all use it.

### Discord link

Set `discord` at the top of `site.config.ts`. Every Discord button uses it, and `/discord` redirects there.

```ts
const discord = "https://discord.glacierlabs.dev";
```

### Text formatting

| Write | Get |
| :--- | :--- |
| `{modules}`, `{commands}`, `{apiHooks}`, `{events}`, `{plugins}`, `{pluginNames}` | Totals filled in from the plugin files, so they never go stale |
| Backticks in docs quick-start steps | Inline code |

### Appearance

The palette is defined in the `:root` block of `src/styles/global.css`.

| Variable | Default |
| :--- | :--- |
| `--surface` | `#0A0E14` |
| `--surface-sunk` | `#0E131B` |
| `--accent-dark` | `#1D2836` |
| `--secondary` | `#6F8AA6` |
| `--primary` | `#A9CBEA` |
| `--highlight` | `#EEF4FA` |
| `--muted` | `#A3B1C1` |

### Logo

Replace the files in `public/`.

| File | Used for |
| :--- | :--- |
| `favicon.ico` | Browser tab, header and footer mark, web manifest and the logo on link previews. Include at least a 48 px size, since previews use the largest one |
| `apple-touch-icon.png` | iOS home-screen icon, 180 × 180. iOS doesn't read ICO files |

To use a different file, set `studio.icon` to its path in `public/`.

## Adding a plugin

1. Copy `src/content/plugins/hub.yaml` to `src/content/plugins/<id>.yaml`. The file name is the plugin's id.
2. Fill in its details and `console` block. The console lines type out one by one as visitors scroll past.
3. Add at least one page in `src/content/docs/<id>/` with `product: <id>` in its frontmatter.
4. Pick its colour in `src/lib/hues.ts`. The docs use it for links and the current page.

The home page also needs a film of its world in `public/films/`. All of them are 60 fps, silent and loop cleanly.

| File | Size | Used on |
| :--- | :--- | :--- |
| `<id>.av1.mp4` | 2560 × 1440, AV1 | Large screens that can play it |
| `<id>.mp4` | 1920 × 1080, H.264 | Laptops and everything else |
| `<id>-tall.mp4` | 810 × 1440, H.264 | Phones and upright tablets |
| `<id>.webp`, `<id>-tall.webp` | First frame of each shape | While a film loads, and for visitors who turned motion off |

The picture that floats in front is set in `projects.pictures` in `site.config.ts`. Enlarge menu screenshots about four times without smoothing first, so they stay crisp at any size.

The plugin then shows up in its own world on the home page, the module wall, the consoles, every total, the docs sidebar, the docs landing page and search. `order` sets its position.

| Field | Notes |
| :--- | :--- |
| `name`, `version`, `tagline`, `summary` | Shown on the home page and in the docs |
| `order` | Sort position, lowest first |
| `icon` | Any icon name from `src/lib/icons.ts` |
| `docsBlurb` | One line on the docs landing card |
| `console` | `title` for the window bar, then `lines`. Each line is `log:`, `cmd:`, `out:` or `warn:` |
| `stats` | `commands`, `apiHooks`, `events`. The module count comes from `modules` |
| `highlights` | Bullet points on the project card |
| `modules` | `id`, `name`, `status` (`new`, `improved` or `core`) and `summary` |

## Writing docs

Each page needs this frontmatter:

```yaml
---
title: Installation
description: One line for search results and link previews.
product: hub
section: Start
order: 2
---
```

- `product` is a plugin id, or a book id from `docs.books` in `site.config.ts`.
- `section` is one of `docs.sections`.
- `label` sets a shorter name for the sidebar.

An image on its own line becomes a figure with the alt text as its caption. Several in a row become a gallery. Screenshots live in `public/shots/<id>/`. A menu cut out on a transparent background stands on a plain panel.

The same syntax takes an `.mp4`, which loops silently while it is on screen. Recordings live in `public/clips/`, each with a `.webp` of its first frame beside it.

Callouts use GitHub syntax. Start a blockquote with `[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]` or `[!CAUTION]`.

Every page is also published as raw Markdown at the same URL with `.md` on the end.

## Project structure

```text
.
├── public/
│   ├── favicon.ico
│   ├── apple-touch-icon.png
│   ├── clips/
│   ├── films/
│   ├── home/
│   └── shots/
├── src/
│   ├── components/
│   ├── content/
│   │   ├── docs/
│   │   └── plugins/
│   ├── layouts/
│   ├── lib/
│   ├── pages/
│   ├── scripts/
│   └── styles/
├── astro.config.ts
├── site.config.ts
└── package.json
```

| Path | Contents |
| :--- | :--- |
| `src/lib/catalog.ts` | Plugins, docs books and computed totals |
| `src/lib/docs.ts` | Docs ordering, grouping and validation |
| `src/lib/enhance.ts` | Callouts, heading anchors and table wrappers, applied at build time |
| `src/styles/docs.css` | Docs colours, motion and everything inside a page |
| `src/lib/og.ts` | Link preview images for every page, rendered at build time |
| `src/scripts/home/glacier.ts` | The glacier: mountains, trees, igloo, sky and light |
| `src/scripts/home/glsl.ts` | Shader code the glacier shares |
| `src/scripts/home/stage.ts` | The camera flight, the eight worlds and the picture quality on each device |
| `src/scripts/home/home.ts` | Turns the scroll position into what the stage shows, plus the other scroll motion |
| `src/scripts/home/four.ts` | The Four in a Row game. Test it with `node --test src/scripts/home/four.test.ts` |
| `src/scripts/home/demos.ts` | The five small demos in the rules section |
| `src/styles/global.css` | Palette, fonts and shared styles |

## Deployment

Run `npm run build` and upload the `dist/` folder to any static host. Pages are written as `.html` files and linked without the extension, so the host has to serve `/docs/hub/commands` from `docs/hub/commands.html`.

| Provider | Configuration |
| :--- | :--- |
| Cloudflare Pages | Build command `npm run build`, output `dist` |
| Vercel | Works as is. `vercel.json` turns on clean URLs and the `/discord` redirect |
| Netlify | Build command `npm run build`, publish `dist` |
| GitHub Pages | Publish the contents of `dist/` |
| Nginx | `try_files $uri $uri.html $uri/ =404;` |

No environment variables are needed.

## Credits

The worlds on the home page are shots from our own trailers. The glacier is drawn in code.

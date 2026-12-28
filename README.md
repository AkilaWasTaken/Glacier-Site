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
| `\n` in a headline | A line break |
| `_word` | The word in the italic serif accent. `"Come _say _hi."` puts "say hi" in italics |
| `{modules}`, `{commands}`, `{apiHooks}`, `{events}`, `{plugins}`, `{pluginNames}` | Totals filled in from the plugin files, so they never go stale |
| Backticks in docs quick-start steps | Inline code |

### Appearance

The Frosted Steel palette is defined in the `:root` block of `src/styles/global.css`.

| Variable | Default |
| :--- | :--- |
| `--surface` | `#151F2C` |
| `--surface-sunk` | `#111A25` |
| `--accent-dark` | `#25374D` |
| `--secondary` | `#647F9C` |
| `--primary` | `#A0B4C8` |
| `--highlight` | `#E2E8F0` |
| `--muted` | `#94A3B8` |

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

The plugin then shows up in the projects section, the module marquee, every total, the docs sidebar, the docs landing page and search. `order` sets its position.

| Field | Notes |
| :--- | :--- |
| `name`, `version`, `tagline`, `summary` | Shown on the home page and in the docs |
| `order` | Sort position, lowest first |
| `icon` | Any icon name from `src/lib/icons.ts` |
| `docsBlurb` | One line on the docs landing card |
| `store` | The BuiltByBit page, linked on the home page and in the docs |
| `source` | GitHub link, only for free and open source plugins. The store button then says it's free |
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

Callouts use GitHub syntax. Start a blockquote with `[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]` or `[!CAUTION]`.

Every page is also published as raw Markdown at the same URL with `.md` on the end.

## Project structure

```text
.
├── public/
│   ├── favicon.ico
│   ├── apple-touch-icon.png
│   └── glacier-*.webp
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
| `src/lib/og.ts` | Link preview images for every page, rendered at build time |
| `src/scripts/igloo.ts` | The animated igloo in the home page hero |
| `src/scripts/motion.ts` | Smooth scrolling and scroll-driven animation |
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

The hero photography is from the [National Park Service](https://npgallery.nps.gov/AssetDetail/3f230eb6-b3ae-4804-afbb-4c494f177615) and is in the public domain.

---
title: Configuration
description: Every GlacierReports file, report reasons, menus, messages, colors and translations.
product: reports
section: Reference
order: 3
---

The files live in `plugins/GlacierReports/`, or `plugins/glacierreports/` on Velocity. Edit them, then run `/reports reload`. Only `storage.yml` and the command aliases need a proxy restart.

| File | Holds |
| --- | --- |
| `settings.yml` | Language, proxy name, date format, time zone, menu and text input style |
| `modules.yml` | Which modules are on |
| `storage.yml` | SQLite or MySQL |
| `modules/<module>.yml` | Each module's rules and its menus: sizes, titles, slots, materials, names and lore |
| `lang/<locale>/<module>.yml` | Chat messages and text box wording |

## How updates treat your files

Every file has a `schema-version`. An update fills in any key your copy doesn't have from the bundled default and never rewrites what you edited. Lists of entries are the exception: when your file has `categories`, Discord `embeds`, queue `tabs` or stats `tiles`, only the entries you kept are used, so deleting one removes it.

A wrong value stops the module from starting and the console names the file and key, such as `modules/reports.yml: general.cooldown must be a duration such as 30s, 10m, 6h or 7d`. A failed reload leaves the module off and says why.

Durations are written like `45s`, `10m`, `6h`, `7d` or `1d12h`. `0s` turns a timer off.

## settings.yml

| Key | Default | Does |
| --- | --- | --- |
| `locale` | `en` | The `lang/<locale>/` folder to use. Missing keys fall back to English |
| `proxy-id` | `local` | This proxy's name. Recorded on every case. Proxies sharing MySQL need different names |
| `date-format` | `yyyy-MM-dd HH:mm` | A Java date pattern |
| `time-zone` | empty | Such as `UTC` or `Europe/Berlin`. Empty uses the proxy's zone |
| `menus.java` | `auto` | `auto` draws chest menus where possible. `chat` uses clickable chat for every Java player |
| `menus.text-input` | `auto` | `auto`, `dialog`, `anvil` or `chat`. See [typing text](/docs/reports/reporting#typing-text) |

## Report reasons

![The reasons as players see them](/shots/reports/reasons.webp)

Reasons are the `categories` section of `modules/reports.yml`, shown in the order they're written:

```yaml
categories:
  cheating:
    name: "&#E2E8F0&lCheating"
    description: "&#94A3B8Hacked clients, macros or other unfair advantages"
    material: DIAMOND_SWORD
    priority: high
```

The key (`cheating`) is saved with each case, so keep it once reports use it. Rename `name` as often as you like. `priority` is where new cases land in the queue: `normal`, `elevated`, `high` or `urgent`. Keys are 1 to 24 letters, digits or underscores. A case whose reason was removed later still shows, under its key.

`gui.reasons.reason-slots` places the reasons in the menu. Delete it to fill the menu row by row.

## The rest of modules/reports.yml

| Key | Default | Does |
| --- | --- | --- |
| `general.cooldown` | `45s` | Time between two reports from one player |
| `general.max-open` | `5` | Open reports one player can have. `0` is no limit |
| `general.details.max-length` | `400` | Longest description, 16 to 400 characters |
| `general.details.required` | `false` | Make players describe what happened before sending |
| `general.attach-chat` | `true` | Attach the chat log, when the `chatlog` module is on |
| `general.escalation` | 3 reporters in `30m` to `urgent` | Raise every open case against a player when enough different players report them |

## Menus

Every menu has a `size` (a multiple of 9, up to 54), a `title` and its icons. An icon has `slot`, `material`, `name`, `lore` and optionally `glow: true`. Slots count from 0 in the top-left. A slot past the end of a smaller menu moves into its bottom row. Materials are Minecraft item names. An item the player's client version doesn't have shows as paper.

The comment above each menu lists its placeholders, such as `{player}`, `{reason}` or `{age}`. A lore line holding only one placeholder is left out when that value is empty, so optional details don't leave blank lines.

The border, filler, page arrows, back and close buttons shared by every menu are in `menus` of `modules/core.yml`.

## Messages and colors

Messages use `&#RRGGBB` and the usual `&` codes, with the same Frosted Steel palette as the other Glacier plugins:

| Use | Color |
| --- | --- |
| Primary | `#A0B4C8` |
| Secondary | `#647F9C` |
| Highlight | `#E2E8F0` |
| Muted text | `#94A3B8` |
| Dark accent | `#25374D` |
| Surface | `#151F2C` |

Anything a player typed, such as a name, details or evidence, is inserted after the color codes are read, so `&c` in a report shows as typed and can't recolor a staff alert. Clients before 1.16 get the closest standard color.

## Translations

Copy `lang/en/` to a new folder such as `lang/de/`, translate it and set `locale: de`. Keys you leave out fall back to English, so a partial translation is fine.

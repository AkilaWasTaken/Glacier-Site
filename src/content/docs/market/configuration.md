---
title: Configuration
description: Files, global settings, the bidding menu, formats and translations.
product: market
section: Reference
order: 4
---

## Files

| File | Contents |
| --- | --- |
| `settings.yml` | Language, date format and the time zone schedules use |
| `storage.yml` | SQLite, MySQL or MongoDB |
| `currencies.yml` | What players can pay with and what one unit is worth. See [currencies](/docs/market/bidding#currencies) |
| `modules.yml` | Which modules are on |
| `modules/<module>.yml` | Each module's settings: permissions, menus, materials, slots, sounds, timers |
| `lang/<locale>/<module>.yml` | Everything players read: messages, titles, the action bar, menu text |
| `auctions/<id>.yml` | One auction: timing, players, payment, bid steps, locations, NPCs and lots. See [auctions and lots](/docs/market/auctions) |
| `server-id` | Created on first start. Marks which held bids belong to this server when several share a database. Don't copy it to another server |

Every bundled file explains its options in comments. Run `/glaciermarket reload all` after editing by hand.

## settings.yml

```yaml
locale: en
date-format: "yyyy-MM-dd HH:mm"
time-zone: ""
```

- `date-format` is a Java `DateTimeFormatter` pattern used by every module.
- `time-zone` takes values like `UTC` or `Europe/Berlin`. Empty uses the server's zone. Cron schedules run in this zone.

## modules/auctions.yml

The settings every auction shares.

```yaml
general:
  cooldown: 1s
  leave-on-quit: true
  action-bar: true
  titles: true
  join-link: true
  lobby-reminders: [ "30s", "10s" ]
  ending-warnings: [ "10s", "5s", "3s" ]
  failed-payment-cooldown: 10m
bid-buttons:
  steps: [ 1, 2, 5, 10 ]
  custom-amount: true
  prompt-timeout: 30s
  cancel-word: "cancel"
  auto-bid: true
  confirm-above: 0
mystery-lots:
  cover: "ENDER_CHEST"
```

| Option | Means |
| --- | --- |
| `cooldown` | Time between `/bm join`, `bid`, `autobid` and `buynow` |
| `join-link` | Adds a clickable join line under the opening message and lobby reminders, for players who can join and haven't |
| `leave-on-quit` | Take players out of the auction when they log off. Their bids stay valid |
| `lobby-reminders` | Server-wide reminders before the first lot. Only those shorter than the lobby are sent |
| `ending-warnings` | Warnings before a lot closes |
| `failed-payment-cooldown` | `ON_WIN` only: how long a winner who couldn't pay can't bid |
| `bid-buttons.steps` | Each number is how many bid steps above the minimum a quick-bid button bids |
| `auto-bid` | Lets players set a limit and be bid for |
| `confirm-above` | Menu bids worth at least this much need a second click. `0` turns it off |
| `mystery-lots.cover` | The material mystery lots show. Its name and lore are in `lang/en/auctions.yml` |

The `menu` section moves every button. Slots count from 0 at the top left, and a slot outside the menu hides the button:

```yaml
menu:
  rows: 6
  slots:
    info: 4
    item: 13
    bid-buttons: [ 20, 21, 23, 24 ]
    custom-bid: 22
    auto-bid: 38
    currency: 39
    leave: 41
    buy-now: 42
    history: [ 29, 30, 31, 32, 33 ]
```

## Colors

The bundled text uses the Frosted Steel palette, shared with GlacierHub and GlacierStaff:

| Role | Color |
| --- | --- |
| Primary | `#A0B4C8` |
| Secondary | `#647F9C` |
| Highlight | `#E2E8F0` |
| Muted text | `#94A3B8` |

Messages start with a symbol for their status: `✔` success, `✖` error, `⚠` warning, `✦` information, `◷` time. Use `&#RRGGBB` for your own colors.

## Words that follow a number

Where a message or currency format has a number, write `{name|one|many}` to pick the word that fits it. `{bids} {bids|bid|bids}` shows "1 bid" and "3 bids", and `{amount} {amount|diamond|diamonds}` does the same for a currency. Each form is a single word, so write `{lots|lot|lots} {lots|goes|go}` rather than putting a space inside one.

## Schema versions

Every file has a `schema-version`. When an installed file's version differs from the bundled one, the console reports it instead of rewriting your file. Missing options use the bundled default.

## Formats

- Durations: `500ms`, `3s`, `5m`, `1h`, `7d`.
- Amounts typed by players: `2500`, `2.5k`, `1m`, `12,345`.
- Locations in auction files: `world, x, y, z, yaw, pitch`. Set them with `/bmvenue` rather than by hand.

## Translations

Copy `lang/en/` to `lang/<locale>/`, translate it and set `locale` in `settings.yml`. Anything missing from a translation falls back to English.

---
title: Configuration
description: Files, global settings, the currency, menus, formats and translations.
product: shards
section: Reference
order: 4
---

## Files

| File | Contents |
| --- | --- |
| `settings.yml` | Language, date format and the time zone the daily limit and daily reward follow |
| `storage.yml` | SQLite, MySQL or MongoDB |
| `modules.yml` | Which modules are on |
| `modules/<module>.yml` | Each module's settings: permissions, payouts, menus, materials, sounds |
| `lang/<locale>/<module>.yml` | Everything players read: messages, titles, the bossbar, menu text |
| `zones.yml` | Your zones. See [zones and payouts](/docs/shards/zones) |
| `holograms.yml` | Your holograms. See [holograms](/docs/shards/holograms) |
| `shops/<page>.yml` | One shop page: title, layout and items. See [shop pages](/docs/shards/shop) |

Every bundled file explains its options in comments. Run `/glaciershards reload all` after editing by hand.

## settings.yml

```yaml
locale: en
date-format: "yyyy-MM-dd HH:mm"
time-zone: ""
```

- `date-format` is a Java `DateTimeFormatter` pattern used by every module.
- `time-zone` takes values like `UTC` or `Europe/Berlin`. Empty uses the server's zone. The daily limit and the daily reward roll over at midnight in this zone.

## modules/wallet.yml

The currency every other module uses.

```yaml
currency:
  format: "&#E2E8F0{amount} &#94A3B8{name}"
  singular: "Shard"
  plural: "Shards"
  compact: false
starting-balance: 0
max-balance: 0
```

| Option | Means |
| --- | --- |
| `format` | How amounts look in every message and menu. `{name}` is the singular or plural, whichever fits |
| `singular`, `plural` | Rename the currency: Gem and Gems, Token and Tokens |
| `compact` | Show `1.2k` and `3.4m` instead of `1,200` and `3,400,000` |
| `starting-balance` | What players who never held shards start with |
| `max-balance` | The most one player can hold. `0` for no limit. Zone payouts are cut down to fit, other changes that would go over it are refused, and `set` lowers the value to it |

Payments, notes and the shard menu are covered in [wallet, rewards and history](/docs/shards/wallet-and-rewards).

## Menus

Every menu has a `menu` section in its module's config with `materials`, `filler` and `border`. The text on each button lives in `lang/en/<module>.yml`.

```yaml
menu:
  materials:
    previous: "ARROW"
    next: "ARROW"
    close: "BARRIER"
  filler:
    enabled: true
    material: "LIGHT_GRAY_STAINED_GLASS_PANE"
    name: " "
  border:
    enabled: true
    material: "GRAY_STAINED_GLASS_PANE"
    name: " "
```

## Colors

The bundled text uses the Frosted Steel palette, shared with the other Glacier plugins:

| Role | Color |
| --- | --- |
| Primary | `#A0B4C8` |
| Secondary | `#647F9C` |
| Highlight | `#E2E8F0` |
| Muted text | `#94A3B8` |

Messages start with a symbol for their status: `✔` success, `✖` error, `⚠` warning, `✦` information, `◷` time. Use `&#RRGGBB` for your own colors.

## Words that follow a number

Where a message has a number, write `{name|one|many}` to pick the word that fits it. `{count} {count|payout|payouts}` shows "1 payout" and "60 payouts". Each form is a single word.

## Schema versions

Every file has a `schema-version`. When an installed file's version differs from the bundled one, the console reports it instead of rewriting your file. Missing options use the bundled default.

## Formats

- Durations: `500ms`, `3s`, `5m`, `1h`, `7d`.
- Amounts typed by players: `2500`, `2.5k`, `1m`, `12,345`.
- Zone corners in `zones.yml`: `[ x, y, z ]`. Set them with the wand rather than by hand.

## Translations

Copy `lang/en/` to `lang/<locale>/`, translate it and set `locale` in `settings.yml`. Anything missing from a translation falls back to English.

---
title: Configuration
description: Files, table and safety settings, ratings, storage and translations.
product: tabletop
section: Reference
order: 2
---

Every file is in `plugins/GlacierTabletop/` and explains its options in comments. Run `/glaciertabletop reload all` after editing. Changes in `storage.yml` need a restart.

## Files

| File | Contents |
| --- | --- |
| `settings.yml` | Language, date format and time zone |
| `storage.yml` | SQLite, MySQL or MongoDB. See [shared storage](/docs/network/storage) |
| `modules.yml` | Which games and features are on |
| `modules/<game>.yml` | Turn time, match clock and the game's options. See [the games](/docs/tabletop/games) |
| `modules/economy.yml` | Currency, limits and the fee. See [stakes](/docs/tabletop/stakes) |
| `modules/tables.yml` | Tables, invites and safety |
| `modules/stats.yml` | Ratings |
| `lang/<locale>/` | Every message and every word on the screen |

## modules/tables.yml

| Setting | Default | What it does |
| --- | --- | --- |
| `open-table-expiry` | 5m | How long an open table waits before it closes |
| `invite-expiry` | 60s | How long an invite can be accepted |
| `announce-open-tables` | on | Tells everyone who can play when a table opens |
| `safe-while-playing` | on | Players in a match can't be hurt or targeted by mobs. Falling into the void still counts |
| `combat-wait` | 10s | After a fight with another player, how long before they can sit down. `0s` turns it off |

## modules/stats.yml

`rating.start` is the rating everyone begins with in each game, 1000 by default. `rating.k-factor` is how far one match can move it, 32 by default. Beating a stronger player moves you further.

![A player's record in each game, and the top players](/clips/tabletop-record.mp4)

## Several servers

Point the servers at the same MySQL or MongoDB database to share records and ratings. World tables and held stakes stay with the server they belong to. Players at different servers can't play each other.

If the database goes away while the server runs, results and stakes are kept in memory and saved when it's back. If you stop the server before that, they're kept in `unsaved.yml` and saved on the next start, so don't delete that file.

When the server starts, the plugin waits up to 30 seconds for MySQL, so it's fine if both start together. If the database still can't be reached, nothing is saved and every table plays free. Fix the database, then restart the server.

## Translating

Copy `lang/en/` to a new folder, such as `lang/de/`, translate it and set `locale: de` in `settings.yml`. Anything you leave out falls back to English.

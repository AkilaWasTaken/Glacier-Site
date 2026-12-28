---
title: Modules
description: All 8 GlacierMarket modules, what each does and where to configure it.
product: market
section: Reference
order: 1
---

Each module has an ID, a config file at `modules/<id>.yml` and a language file at `lang/en/<id>.yml`. Turn them on or off in `modules.yml` or from `/glaciermarket modules`, and reload one with `/glaciermarket reload <id>`.

When a module is off, its commands stay registered and answer with a "module disabled" message instead of vanishing from the command list.

## Defaults

All modules start enabled except `discord`, which needs a webhook first. `core` is always on and isn't listed.

![The module menu](/shots/market/modules-menu.webp)

## Reference

| ID | Name | What it does | Guide |
| --- | --- | --- | --- |
| `core` | Core | `/glaciermarket` help, module menu, status and reload | |
| `auctions` | Auctions | Sessions, lot draws, held bids, auto-bid, buy-now, delivery and the bidding menu | [Bidding and payments](/docs/market/bidding) |
| `scheduler` | Scheduler | Opens auctions on cron schedules or intervals, with countdown warnings | [Schedules](/docs/market/venue-and-schedules#schedules) |
| `editor` | Editor | Create and edit auctions, lots and rewards in a menu | [Editor](/docs/market/editor-and-history#the-editor) |
| `venue` | Venue | Spawn points, the display stand and the entrance, exit and auctioneer NPCs | [Venue](/docs/market/venue-and-schedules#the-venue) |
| `claims` | Claims | A claim box for winnings that didn't fit or came in while offline | [Claim box](/docs/market/editor-and-history#claim-box) |
| `history` | History | Every sale, per-player purchases and a top buyers board | [History](/docs/market/editor-and-history#history) |
| `discord` | Discord | Posts openings and sales to a Discord webhook | [Discord](/docs/market/editor-and-history#discord) |

## How they depend on each other

Only `auctions` runs sessions. The other modules add to it, and none of them stop working when another is off.

| If this is off | Then |
| --- | --- |
| `auctions` | Schedules skip their runs, NPCs and the display stand do nothing when clicked |
| `claims` | Items that don't fit are kept and handed over on the player's next join |
| `history` | Sales aren't recorded and the menu doesn't show last sale prices |
| `scheduler` | Auctions only open with `/bm start` or the API |
| `venue` | Auctions run without NPCs or a display stand. Teleports to the spawn point still work |

Modules only reach each other through the [public API](/docs/market/api) and Bukkit events. That's what lets you turn any of them off while the server runs.

---
title: Commands and permissions
description: All 8 GlacierMarket commands, their subcommands and aliases, and every permission node.
product: market
section: Reference
order: 2
label: Commands
---

Each command has a `glacier` name and keeps short names as aliases. If another plugin takes an alias, use the `glacier` name or the `glaciermarket:` prefix. Tab completion covers subcommands, auction IDs and schedule IDs.

When a module is off, its commands still exist and reply that the module is disabled.

## Bidding

`/glacierauction` has the aliases `bm`, `blackmarket`, `darkauction` and `da`. With no subcommand it opens the bidding menu.

| Command | Does | Permission |
| --- | --- | --- |
| `/bm [open] [auction]` | Open the bidding menu | `glaciermarket.members.auctions.join` |
| `/bm join [auction]` | Join a running auction | `glaciermarket.members.auctions.join` |
| `/bm leave` | Leave. Bids you hold still count | `glaciermarket.members.auctions.join` |
| `/bm mute` | Hide or show auction announcements. Auctions you joined still message you | `glaciermarket.members.auctions.join` |
| `/bm list` | See running auctions | none |
| `/bm bid <amount>` | Bid on the current lot. `2.5k` and `1m` work | `glaciermarket.members.auctions.bid` |
| `/bm autobid <limit\|off>` | Bid for you up to a limit, or stop | `glaciermarket.members.auctions.bid` |
| `/bm buynow` | Buy the current lot at its buy-now price | `glaciermarket.members.auctions.bid` |
| `/bm currency <currency>` | Choose what you pay with | `glaciermarket.members.auctions.bid` |
| `/bm start <auction>` | Open an auction now | `glaciermarket.manage.auctions.control` |
| `/bm stop <auction>` | End an auction and refund held bids | `glaciermarket.manage.auctions.control` |
| `/bm skip <auction>` | Move to the next step: end the lobby, open bidding or close a lot | `glaciermarket.manage.auctions.control` |

When only one auction runs, the auction name can be left out. Some subcommands have a second name: `open` is also `menu`, `leave` is `quit`, `autobid` is `max`, `buynow` is `buy`, `mute` is `quiet` and `list` is `info`.

## Everything else

| Command | Aliases | Permission |
| --- | --- | --- |
| `/glaciermarket [help\|modules\|status\|reload]` | | `glaciermarket.members.core.use`, management needs `glaciermarket.manage.core.*` |
| `/glacierschedule [next\|list]` | `bmschedule`, `auctionschedule` | `glaciermarket.members.scheduler.view` |
| `/glacierschedule editor\|add\|remove\|run` | | `glaciermarket.manage.scheduler.edit` |
| `/glaciermarketeditor [auction\|create <id>\|delete <id>]` | `bmeditor`, `auctioneditor` | `glaciermarket.manage.editor.use` |
| `/glaciervenue set\|clear\|tp <point> <auction>` | `bmvenue`, `auctionvenue` | `glaciermarket.manage.venue.edit` |
| `/glaciervenue info <auction>`, `respawn` | | `glaciermarket.manage.venue.edit` |
| `/glacierclaims` | `claims`, `bmclaims` | `glaciermarket.members.claims.use` |
| `/glacierhistory [player\|top]` | `bmhistory`, `auctionhistory` | `glaciermarket.members.history.use` |
| `/glaciermarketdiscord test` | `bmdiscord` | `glaciermarket.manage.discord.test` |

`/glaciermarket` on its own opens the help page. `/glaciermarket help [module] [page]` lists the commands you can use, optionally for one module. `/glaciermarket modules` opens the module menu: left-click turns a module on or off, right-click prints its details in chat. `/glaciermarket modules <enable|disable|toggle> <module|all>` does the same from chat. `/glaciermarket status [module]` shows each module's state and version, and why a module failed to start. `/glaciermarket reload <module>` rebuilds one module from its files. `/glaciermarket reload all` does every running module and also re-reads `settings.yml` and `lang/<locale>/global.yml`. `general.cooldown` in `modules/core.yml` sets the wait between reloads.

The schedule and venue subcommands have second names too: `editor` is also `edit`, `add` is `set` and `remove` is `delete` for schedules, and `clear` is `remove`, `tp` is `teleport` and `info` is `list` for the venue.

## All permissions

Everyone gets `glaciermarket.members`. `glaciermarket.admin` (op by default) includes it and every management node.

| Permission | Default | Allows |
| --- | --- | --- |
| `glaciermarket.members.core.use` | everyone | `/glaciermarket` |
| `glaciermarket.members.core.help` | everyone | `/glaciermarket help` |
| `glaciermarket.members.auctions.join` | everyone | Joining, watching and leaving auctions |
| `glaciermarket.members.auctions.bid` | everyone | Bidding, auto-bid and buy-now |
| `glaciermarket.members.scheduler.view` | everyone | `/bmschedule next` and `list` |
| `glaciermarket.members.claims.use` | everyone | `/claims` |
| `glaciermarket.members.history.use` | everyone | `/bmhistory`, your own purchases and the top buyers |
| `glaciermarket.manage.core.modules` | op | Turning modules on and off |
| `glaciermarket.manage.core.status` | op | Module status and errors |
| `glaciermarket.manage.core.reload` | op | Reloads |
| `glaciermarket.manage.core.enableall` | op | Enable All in the module menu |
| `glaciermarket.manage.core.disableall` | op | Disable All in the module menu |
| `glaciermarket.manage.auctions.control` | op | `/bm start`, `stop` and `skip` |
| `glaciermarket.manage.scheduler.edit` | op | Adding, editing, running and removing schedules |
| `glaciermarket.manage.editor.use` | op | The editor |
| `glaciermarket.manage.venue.edit` | op | Placing points and NPCs |
| `glaciermarket.manage.history.others` | op | Another player's purchases |
| `glaciermarket.manage.discord.test` | op | `/bmdiscord test` |

Every node can be renamed under `permissions:` in the module's config. An auction can also ask for its own node with `join-permission`, for VIP-only auctions.

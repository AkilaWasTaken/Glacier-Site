---
title: Editor, claims and history
description: Build auctions in a menu, collect winnings from the claim box, browse sales and post them to Discord.
product: market
section: Guides
order: 4
label: Editor and history
---

## The editor

![One lot in the editor](/shots/market/lot-editor.webp)

`/bmeditor` lists every auction. Click one to edit it, shift-right-click twice to delete it, or use the create button. From chat:

```text
/bmeditor <auction>
/bmeditor create <id>
/bmeditor delete <id>
```

IDs use up to 32 of `a-z`, `0-9`, `-` and `_`. Deleting keeps a copy as `auctions/<id>.yml.deleted`.

### An auction

The bottom row has the auction's name, whether schedules can open it, and a settings button. The settings page covers everything else in the auction file except locations, NPCs and lots:

| Group | Settings |
| --- | --- |
| Players | Lots per session, player limits, win limit, entry fee, join permission |
| Paying | Payment mode, currencies, bid steps, raising your own bid |
| Timing | Lobby, preview, bidding, time between lots, longest lot, anti-snipe window and clock |
| Joining | Late joiners, teleport on join, send back on leave, join to bid, announce to everyone, opening the menu on preview and on bidding |

Left and right clicks raise and lower numbers, shift changes them faster, and toggles switch with one click. Prices, permissions, currencies and steps are typed in chat.

The rest of the menu lists its lots, with each lot's real odds as a percentage. Click any item in your inventory to add it as a lot, or hold it and press the add button. Shift-right-click a lot twice to delete it. Each lot shows its buy-now, reserve, cooldown and mystery settings when it has them.

### A lot

| Button | Sets |
| --- | --- |
| Item | Click an item in your inventory to replace it |
| Chance | Left and right click for ±1, shift for ±10 |
| Per session | How often it can come up in one session |
| Starting price | Typed in chat |
| Buy now | Typed in chat. Shift-right turns it off |
| Reserve | Typed in chat. Shift-right turns it off |
| Mystery lot | Toggle |
| Cooldown | Sessions it sits out after coming up. Left and right click for ±1, shift for ±5 |
| Give the item | Toggle. Off shows the item but only hands out the extras |
| Currencies | Typed in chat, or shift-right to use the auction's |
| Extra items | A menu you drag reward items into |
| Commands | Add a line from chat, right-click to remove the last, shift-right to clear |
| Bid steps | Typed in chat as `0s 100, 30s 10%`, or shift-right to use the auction's |

> [!NOTE]
> Saving from the editor rewrites the auction file without its comments. `example.yml` keeps a commented copy inside the JAR.

## Claim box

Winnings that didn't fit in a player's inventory, or that were won while they were offline, wait in `/claims`. Click an item to take it, or collect everything at once. Players are reminded on join while anything is waiting.

![Items waiting in the claim box](/shots/market/claims.webp)

Other plugins can put items in a player's claim box with the [Claims API](/docs/market/api#feature-apis).

## History

Every sold lot is saved with its buyer, price, currency, bid count, date and the item itself.

![A past sale, with the buyer and the price](/shots/market/history.webp)

| Command | Shows |
| --- | --- |
| `/bmhistory` | Recent sales |
| `/bmhistory <player>` | That player's purchases. Someone else's needs `glaciermarket.manage.history.others` |
| `/bmhistory top` | The top buyers by total spent |

Sales older than `keep-for` (90 days by default) are deleted on startup. `0` keeps them forever. The bidding menu shows what a lot last sold for while History is on.

## Discord

The `discord` module posts to a webhook when an auction opens and when lots sell. It starts off.

1. In Discord, open the channel's settings, then Integrations, then Webhooks, and create one.
2. Set `GLACIERMARKET_DISCORD_WEBHOOK` in the server's environment, or paste the URL as `webhook-url` in `modules/discord.yml`.
3. Turn the module on in `/glaciermarket modules`.
4. Run `/bmdiscord test`.

```yaml
username: "Black Market"
avatar-url: ""
events:
  session-start: true
  lot-sold: true
  lot-unsold: false
  session-end: false
colors:
  opening: "#A0B4C8"
  sale: "#E2E8F0"
  quiet: "#647F9C"
```

Mystery lots are posted with their real item once they sell.

---
title: Wallet, rewards and history
description: The shard menu, payments, shard notes, staff tools, the daily reward, the leaderboard and history.
product: shards
section: Guides
order: 3
label: Wallet and rewards
---

## The shard menu

`/shards` opens one menu for everything. The player's head shows their balance, rank, today's zone earnings and lifetime totals. Below it are buttons for zones, the shop, the daily reward, the leaderboard, history, sending shards, writing a note, and whether a boost is running. The menu updates every second, so the zone countdown stays live while it's open.

![The shard menu](/shots/shards/shard-menu.webp)

Buttons for modules that are off, or that the player can't use, aren't shown. Set `menu.open-on-command: false` in `modules/wallet.yml` to show the balance in chat instead.

## Payments

![Sending shards to a player](/shots/shards/send-shards.webp)

```text
/shards pay Sam 2.5k
```

Amounts accept `2500`, `2.5k`, `1m` and `12,345`.

| Option in `pay` | Does |
| --- | --- |
| `minimum` | Smallest payment allowed |
| `cooldown` | Time between payments |
| `confirm-above` | Payments at or above this ask for a click first. `0` turns it off |
| `tax-percent` | Percent of each payment that disappears, rounded down. The sender is shown the tax |
| `allow-offline` | Let players pay people who are offline |

The receiver's `max-balance` is checked before anything is taken, so shards can't vanish into a full wallet.

**Send Shards** in the menu shows everyone online as a head. Click one and type the amount in chat. The same checks apply.

## Shard notes

`/shards withdraw 500` takes 500 shards and hands over a paper note worth 500. Players can trade it, sell it or keep it in a chest. Whoever right-clicks it gets the shards.

![Writing a note](/shots/shards/note.webp)

Every note has its own ID in storage, deleted when it's redeemed. If someone duplicates a note, only the first copy pays and the rest crumble. Notes share the payment cooldown, and `notes.minimum` sets the smallest one.

## Staff tools

![Managing a player's wallet](/shots/shards/staff-menu.webp)

| Command | Does |
| --- | --- |
| `/shards give <player> <amount>` | Add shards |
| `/shards give * <amount>` | Give every online player shards, for events |
| `/shards take <player> <amount>` | Take shards |
| `/shards set <player> <amount>` | Set a balance |
| `/shards manage <player>` | A menu with the player's head, balance and history, buttons to give, take and set, and a double-click reset |

Every change is written to the player's history with who made it.

## The daily reward

`/sharddaily` opens a calendar. Claiming on days in a row walks the player along it.

![Day five, ready to claim](/shots/shards/daily.webp)

```yaml
calendar:
  - amount: 25
  - amount: 50
  - amount: 75
  - amount: 100
  - amount: 150
  - amount: 200
  - amount: 500
after-last-day: "REPEAT"
reset-on-miss: true
```

| Option | Means |
| --- | --- |
| `calendar` | One entry per day, up to 28. Each can pay `amount`, run console `commands` (`{player}` and `{uuid}` are filled in) and show a `label` in the menu |
| `after-last-day` | `REPEAT` keeps paying the last day. `LOOP` starts over at day 1 |
| `reset-on-miss` | Missing a day sends the player back to day 1. `false` only pauses the streak |
| `join-reminder` | A clickable line on join when today's reward is waiting |

Days follow `time-zone` in `settings.yml`.

## The leaderboard

`/shardtop` opens the richest players with their heads, 28 per page, and a button that jumps to your own rank. `/shardtop chat` lists the top 10 in chat.

![The richest players](/shots/shards/leaderboard.webp)

The board is rebuilt every `refresh-rate` (60 seconds), not on every change, so it stays light on big servers. Between rebuilds the menu, the chat list and the `%glaciershardstop_...%` placeholders all show the same snapshot. Names in `hidden-players` are left off, such as staff test accounts.

## History

`/shardhistory` lists every change to a player's shards: zone payouts, payments, purchases, sales, refunds, notes, daily rewards and staff changes, each with the balance after it.

![Every change, who made it and the balance after](/shots/shards/history.webp)

```text
+93 Shards    AFK zone · Spawn AFK · 62 payouts
-150 Shards   Shop purchase · Diamonds ×3
-2,500 Shards Sent to a player · Sam
```

Payouts from the same zone within `merge-zone-payouts` (10 minutes) share one line. The book at the bottom holds lifetime totals for earned, spent, sent and received, kept even after old lines are dropped.

| Option | Means |
| --- | --- |
| `max-entries` | Lines kept per player, from 10 to 1000. The oldest go first |
| `keep-for` | Lines older than this are dropped when a player's history loads. `0` keeps them |
| `merge-zone-payouts` | `0` keeps every payout on its own line |

`/shardhistory <player>` shows someone else's, with `glaciershards.manage.history.others`.

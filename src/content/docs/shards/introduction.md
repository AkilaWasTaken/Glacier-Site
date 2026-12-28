---
title: Introduction
description: What GlacierShards does, what it needs, and how a payout is worked out.
product: shards
section: Start
order: 1
---

GlacierShards is an AFK currency plugin for Paper and Folia. Players stand in a zone, a bar at the top of the screen counts down to their next payout, and shards land in their wallet. They spend them in a shop you lay out yourself, send them to friends, claim a daily reward and climb a leaderboard. It ships as a single JAR with 8 modules. Every module except Core can be turned on or off while the server runs.

It shares its architecture with [GlacierHub](/docs/hub/introduction), [GlacierStaff](/docs/staff/introduction) and [GlacierMarket](/docs/market/introduction): the same module system, storage engine, command framework, language files and API style.

## Where players start

Players only need `/shards`. It opens the shard menu: their head with balance, rank, today's zone earnings and lifetime totals, the zone they're in with a live countdown, and buttons for the shop, the daily reward, the leaderboard, history, sending shards and writing a note. Buttons for modules that are off, or that the player can't use, aren't shown.

![The shard menu](/shots/shards/hero-menu.webp)

## How a payout is worked out

1. **The zone.** Each zone pays its own amount every interval, 1 shard every 60 seconds by default. Where zones overlap, the highest priority the player is allowed into wins.
2. **The rank.** The best multiplier the player has applies. `vip` is x1.5 out of the box.
3. **The boost.** A running `/shardzone boost` multiplies on top. x1.5 with a x2 boost pays x3.
4. **The fraction.** Balances are whole numbers. The part below one shard is kept for the next payout, so x1.5 on 1 shard pays 1, 2, 1, 2 instead of rounding the bonus away.
5. **The limits.** If a daily limit is set and the player has reached it, nothing is paid until midnight.

Walking out and back in within 30 seconds keeps the timer. Staying 30 minutes, 1 hour and 2 hours in one zone pays bonus shards on top. When the player leaves, they're told what they earned there.

## What you get

| Area | Modules |
| --- | --- |
| Earning | `zones`, `rewards` |
| Spending and sending | `wallet`, `shop` |
| Looking back | `leaderboard`, `history` |
| Running the plugin | `core` |

The [module reference](/docs/shards/modules) covers each one.

## Requirements

- Paper 1.13.2 or newer (tested through 26.x), or Folia 1.19.4+
- Java 8 or newer. Folia needs Java 17+

Optional, used when present:

| Plugin | Used for |
| --- | --- |
| WorldGuard | Zones that follow a WorldGuard region. Versions 6 and 7 both work |
| PlaceholderAPI | Five expansions, and placeholders in messages |
| DecentHolograms | Leaderboard, boost and zone holograms |

Box zones need nothing else: select two corners with the wand and you have a zone.

## Folia

Folia is detected on startup. GlacierShards then checks each player on their own region thread, teleports asynchronously, and runs payout commands on the global thread. No setting is needed for this.

## Where to go next

1. [Install it](/docs/shards/installation).
2. Learn how [zones and payouts](/docs/shards/zones) work.
3. Lay out your [shop pages](/docs/shards/shop).
4. On a network, use [shared storage](/docs/network/storage) so balances follow players between servers.

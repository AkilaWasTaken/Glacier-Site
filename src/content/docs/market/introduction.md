---
title: Introduction
description: What GlacierMarket does, what it needs, and how its auctions stay fair.
product: market
section: Start
order: 1
---

GlacierMarket is a black market plugin for Paper and Folia. Auctions open on a schedule, draw random lots from a list you control, and let players bid against each other in a live menu. It ships as a single JAR with 8 modules. Every module except Core can be turned on or off while the server runs.

It shares its architecture with [GlacierHub](/docs/hub/introduction) and [GlacierStaff](/docs/staff/introduction): the same module system, storage engine, command framework, language files and API style.

## How a session runs

![A Totem of Undying with eight seconds left](/shots/market/hero-bidding.webp)

1. **Lobby.** The auction opens and players join, through `/bm join` or the entrance NPC. If too few join before the countdown ends, the session is called off and entry fees are refunded.
2. **Preview.** Each lot is revealed for a few seconds with its starting price. Mystery lots show a cover item instead.
3. **Bidding.** Players bid from the menu, the chat or the auctioneer NPC. Late bids add time back on the clock.
4. **Settling.** The highest bid wins. Items go straight to the inventory, or to the claim box if they don't fit. Console commands run for ranks and keys.
5. **Next lot.** This repeats until every drawn lot has had its turn. The session ends with a summary of what sold and who spent the most.

## Held bids

With the default `ESCROW` payment, the money is taken when you bid and given back when someone outbids you. You can't bid more than you have, and the winner has already paid by the time the lot closes. Held bids are saved to storage, and anything still held after a crash is refunded on the next start. See [bidding and payments](/docs/market/bidding).

## What you get

| Area | Modules |
| --- | --- |
| Running auctions | `auctions`, `scheduler` |
| Setting them up | `editor`, `venue` |
| After the sale | `claims`, `history`, `discord` |
| Running the plugin | `core` |

The [module reference](/docs/market/modules) covers each one.

## Requirements

- Paper 1.13.2 or newer (tested through 26.x), or Folia 1.19.4+
- Java 8 or newer. Folia needs Java 17+
- At least one currency: Vault with an economy plugin, PlayerPoints, GlacierHub points, or the built-in levels and item currencies

Optional, used when present:

| Plugin | Used for |
| --- | --- |
| Vault | The `VAULT` currency type |
| PlayerPoints | The `PLAYERPOINTS` currency type |
| GlacierHub | The `GLACIERHUB` currency type, paid in hub Points |
| PlaceholderAPI | Three expansions, and placeholders in messages |

NPCs are ordinary mobs with their AI turned off, and the display stand is made of armor stands, so you don't need an NPC or hologram plugin.

## Folia

Folia is detected on startup. GlacierMarket then uses region and entity schedulers, teleports asynchronously, handles NPCs and the display stand on the region they're in, and runs reward commands on the global thread. No setting is needed for this.

## Where to go next

1. [Install it](/docs/market/installation).
2. Learn how [auctions and lots](/docs/market/auctions) are set up.
3. Place the [venue and schedules](/docs/market/venue-and-schedules).
4. On a network, use [shared storage](/docs/network/storage) so history and claims follow players.

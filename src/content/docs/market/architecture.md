---
title: Architecture
description: Package boundaries, shared services, startup order and how money moves through an auction.
product: market
section: Develop
order: 2
---

GlacierMarket is one Maven project that produces one JAR, with the same module system, storage engine, command framework and API style as GlacierHub and GlacierStaff.

## Project layout

```text
src/main/java/dev/glacierlabs/glaciermarket/
  GlacierMarket.java      Bukkit entry point
  api/                    public API
  runtime/
    GlacierMarketRuntime  composition root: startup and shutdown order
    bridge/               API service and main-thread guard
    catalog/              auction files: lots, bid steps, locations, NPCs
    commands/             command framework
    config/               YAML files, module states, global settings
    economy/              currencies and value conversion
    lifecycle/            module manager, module context, built-in module list
    modules/<module>/     one package per feature
    platform/             Paper/Folia schedulers and version-safe names
    storage/              SQLite, MySQL, MongoDB and the write-behind store
    util/                 text, durations, chat prompts, menus
```

Modules never import each other. They talk through the API package and Bukkit events. `ArchitectureBoundaryTest` enforces this in the build.

Two shared services sit outside the modules because several of them need the same data: `AuctionCatalog` reads `auctions/<id>.yml` and tells listeners when an auction changes, and `Currencies` reads `currencies.yml` and converts value to units.

## Startup order

`GlacierMarketRuntime` starts, in order:

1. the menu framework
2. global settings and text
3. storage
4. currencies and the auction catalog
5. saved module states
6. the command router
7. the module manager with every built-in module
8. the Bukkit API service

Shutdown runs the other way. The API is invalidated first, then modules stop, which ends running sessions and refunds held bids. Open menus close, and storage closes last so the refunds are written.

## How money moves

`Treasury` in the auctions module is the only class that takes or gives money.

| Step | What happens |
| --- | --- |
| Bid placed | The amount is taken and a hold is saved to storage |
| Outbid | The previous hold is paid back |
| Own bid raised | Only the difference is taken |
| Lot sold | The winner's hold is consumed |
| Session stopped | The current hold is paid back |
| Start after a crash | Every saved hold from this server is paid back |

Each hold records the server that took it, from the `server-id` file, so servers sharing a database only refund their own. Payments to offline players are queued and handed over on their next join, and each queued record is only handed over once. Refunds that can't reach a player, because they logged off or the server is stopping, are queued the same way. Items that don't fit go to the Claims API, or are queued the same way when Claims is off. Entry fees use the same holds, so a crash during the lobby refunds them too.

## The engine

`AuctionEngine` runs every session from one tick, twice a second. Its public methods are `synchronized`, so menu clicks, chat prompts and NPC clicks from different Folia regions can't interleave a bid. Each lot is a small state machine: preview, bidding, closed. Auto-bids are placed in the same call as the bid that set them off, before the method returns.

## Threads and Folia

| Call | Runs on |
| --- | --- |
| `ModuleContext.repeat` / `later` | The global thread |
| `Platform.runFor(player, …)` | The player's own thread: menus, titles, teleports |
| `Platform.runAt(location, …)` | The region that owns the location: NPCs and the display stand |
| `ModuleContext.async` | Background, in order with storage writes |
| `Platform.runGlobal` | Reward commands |

## Adding a module

1. Add a public interface under `api` only if other plugins need it, and expose it from `GlacierMarketApi`.
2. Create a package under `runtime.modules` with a module facade and clearly named services, listeners, commands or menus.
3. Add an ID to `ModuleIds`, register one instance in `BuiltInModules` and add its default state to `modules.yml`.
4. Register Bukkit resources through `ModuleContext` and make cleanup idempotent.
5. Add `modules/<id>.yml` and `lang/en/<id>.yml` with a `schema-version`.
6. Declare commands and permissions in `plugin.yml` and add the permissions to `glaciermarket.admin`.

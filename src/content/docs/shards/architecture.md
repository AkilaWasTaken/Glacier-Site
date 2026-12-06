---
title: Architecture
description: Package boundaries, startup order, how a payout is decided and how balances are stored.
product: shards
section: Develop
order: 2
---

GlacierShards is one Maven project that produces one JAR, with the same module system, storage engine, command framework and API style as GlacierHub, GlacierStaff and GlacierMarket.

## Project layout

```text
src/main/java/dev/glacierlabs/glaciershards/
  GlacierShards.java      Bukkit entry point
  api/                    public API
  runtime/
    GlacierShardsRuntime  composition root: startup and shutdown order
    bridge/               API service and main-thread guard
    commands/             command framework
    config/               YAML files, module states, global settings
    lifecycle/            module manager, module context, built-in module list
    modules/<module>/     one package per feature
    platform/             Paper/Folia schedulers and version-safe names
    storage/              SQLite, MySQL, MongoDB and the write-behind store
    util/                 text, durations, amounts, chat prompts, menus
```

Modules never import each other. They talk through the API package and Bukkit events. `ArchitectureBoundaryTest` enforces this in the build. That's why the shop, zones and rewards pay through `WalletApi` rather than the wallet module's own classes, and why each of them keeps working, or says why it can't, when the wallet is turned off.

## Startup order

`GlacierShardsRuntime` starts, in order:

1. the platform scheduler and the menu framework
2. global settings and text
3. storage
4. saved module states
5. the command router
6. the module manager with every built-in module
7. the Bukkit API service

Shutdown runs the other way. The API is invalidated first, then modules stop, open menus close, scheduled tasks are cancelled, and storage closes last so the final balances are written.

## How a payout is decided

`ZoneEngine` checks every online player once per `check-every` (1 second).

| Step | What happens |
| --- | --- |
| Find the zone | Every enabled zone that contains the player and that they have the permission for. The highest priority wins |
| Check the player | The earn permission, the game mode and the per-IP limit |
| Count the time | The timer for that zone moves on. Leaving and coming back within the grace keeps it |
| Pay | The zone's amount × the rank multiplier × the boost, plus the fraction kept from last time. `ShardsZoneRewardEvent` can change or cancel it |
| Limit | The daily limit cuts the payout down to what's left for today |
| Record | `WalletApi.deposit` with `ZONE`, which fires the balance events and writes history |

Milestones are checked in the same pass and paid through the same deposit, without multipliers.

## How balances are stored

Balances live in the wallet module's ledger, one entry per player, loaded when the module starts. Every change goes through one method that fires `ShardsBalanceChangeEvent`, applies the change, saves it and fires `ShardsTransactionEvent`. A payment takes from the sender first, then pays the receiver. If the second half fails, the sender is refunded straight away and the refund shows in their history.

Servers sharing MySQL or MongoDB never overwrite each other's changes. Every balance is saved with a compare-and-set on a revision stored next to it. When another server wrote first, for example a payment to a player who is online somewhere else, its change is added to the local balance and the save is tried again. `BalanceWriter` does this, and the same merge runs when a player joins and, with MySQL or MongoDB, every 60 seconds for every stored balance, so the leaderboard catches up with balances changed elsewhere. History books are saved the same way: on a conflict the stored book is read again and the new line is added to it. With MySQL or MongoDB, the running boost is read again every 10 seconds, and a player's daily zone earnings when they join.

Shard note IDs are saved when a note is written and deleted when it's redeemed, so a copied note finds nothing to redeem.

## Threads and Folia

| Call | Runs on |
| --- | --- |
| `ModuleContext.repeat` / `later` | The global thread |
| `Platform.forEachOnline(…)` | Each player's own thread: zone checks, bossbars, titles |
| `Platform.runFor(player, …)` | The player's own thread: menus, teleports, outlines |
| `ModuleContext.async` | Background, in order with storage writes |
| `Platform.runGlobal` | Console commands from zones, the shop and rewards |

## Adding a module

1. Add a public interface under `api` only if other plugins need it, and expose it from `GlacierShardsApi`.
2. Create a package under `runtime.modules` with a module facade and clearly named services, listeners, commands or menus.
3. Add an ID to `ModuleIds`, register one instance in `BuiltInModules` and add its default state to `modules.yml`.
4. Register Bukkit resources through `ModuleContext` and make cleanup idempotent.
5. Add `modules/<id>.yml` and `lang/en/<id>.yml` with a `schema-version`.
6. Declare commands and permissions in `plugin.yml` and add the permissions to `glaciershards.admin`.

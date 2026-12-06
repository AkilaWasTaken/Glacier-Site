---
title: Architecture
description: Package boundaries, the worker thread, how menus are drawn on each client, module lifecycle and storage guarantees.
product: reports
section: Develop
order: 2
---

GlacierReports is one Maven project that builds one JAR for Velocity, BungeeCord and WaterdogPE. It uses the same module system, configuration layout and command style as GlacierHub and GlacierStaff, adapted for a proxy: there's no Bukkit, no main thread and no inventory API, so menus are drawn with packets.

## Packages

| Package | Holds |
| --- | --- |
| `api` | The supported surface for other plugins |
| `platform.velocity`, `platform.bungee`, `platform.waterdog` | The three entry points. Each one only wraps players, commands and events |
| `platform.packet` | Chest menus, anvils and dialogs through PacketEvents |
| `runtime` | Startup and shutdown, the worker thread and shared services |
| `runtime.lifecycle` | Registers, starts, stops and reloads modules |
| `runtime.modules.<name>` | One feature each |
| `runtime.commands` | Routes the two root commands to whichever module owns them |
| `runtime.config` | YAML, module switches, storage settings and the migration from the old 2.x plugin |
| `runtime.menu` | The menu model, config-driven icons and menu sessions |
| `runtime.storage` | The SQL store |

A feature never imports another feature's package. Shared behaviour goes through the services or a small interface, the way chat evidence reaches the reports module.

## Threads

The thread layout follows GlacierHub and GlacierStaff. A proxy has no main thread, so one thread, `GlacierReports-Worker`, does the job Bukkit's scheduler does there.

| Thread | What runs on it |
|---|---|
| `GlacierReports-Worker` | Storage, menu sessions, commands, clicks, form answers and timers. Report code never needs locks. Each player can have three actions waiting; past that they're dropped, so a held-down click can't flood the database. |
| `GlacierReports Discord webhook` | Webhook posts, so a slow Discord never holds up the worker. |
| The proxy's own threads | Join, quit, server switch and chat. The chat log keeps its buffers in concurrent maps and never blocks; everything else hops onto the worker. |

Modules schedule through their `ModuleContext` with `repeat`, `later` and `async`. Each returns a `ScheduledTask`, the same handle the other plugins use, and the context cancels anything still pending when the module stops or reloads. An exception is logged with the module's name and never stops the worker.

On shutdown the worker finishes queued database work for up to 10 seconds, then logs how many tasks it had to drop.

## Menus on every client

A menu is a grid of icons with an action per slot. The same object is drawn three ways: a chest window on Java with PacketEvents, a button form on Bedrock, and clickable chat lines for anything else. Bedrock and chat only have plain clicks, so every action is its own icon.

The chest window uses ID 127, above the range vanilla servers cycle through, and the backend never sees it. The client predicts its own clicks, so each click is cancelled and answered by resending the menu, the player's own inventory as last sent by the backend, and an empty cursor. When the backend opens a screen of its own, or the player switches server or respawns, the menu is dropped quietly.

Each player has one menu session with a random token. A click is only accepted when the token, the connection and the open screen all match, so a click from an old menu or a reconnected player does nothing. When the next menu has the same size and title, only the icons are resent, which keeps the cursor still while paging.

## Modules

Each module gets a fresh context when it starts. The context reads the module's YAML and language file and owns everything the module registers: subcommands, timers, journal listeners, player listeners and shared services. Stopping the module closes the context, which releases all of it in reverse order. Reload is stop and start.

Both root commands are registered with the proxy once. The router forwards them to the current owner, so a module that's off answers that it's off instead of vanishing, and turning it back on needs no restart.

## Storage

The store uses one JDBC connection on the worker, with SQLite or MySQL. Every change to a case takes the journal sequence row first, writes the change only if the case's revision still matches, then appends the journal entry in the same transaction. That gives two guarantees: two moderators can't both claim one case, and journal entries can be read in ID order without missing one.

The store uses the database clock, so proxies with drifting clocks agree on cooldowns and expiry. Alerts, Discord posts and API listeners all read the journal every two seconds, which is how an alert reaches staff on another proxy.

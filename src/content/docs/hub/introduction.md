---
title: Introduction
description: What GlacierHub does, what it needs, and how it's put together.
product: hub
section: Start
order: 1
---

GlacierHub is a hub and lobby plugin for Paper and Folia. It ships as a single JAR with 22 modules: a server selector, a native queue, cosmetics, parkour, a Points economy with a shop, friends, vote rewards and the usual lobby protections. Every module except Core can be switched on or off while the server runs.

Version 2.0.0 is a full rewrite of 1.x. The shared library and the ProtocolLib requirement are gone, so the plugin runs on its own.

## What you get

![The server menu](/shots/hub/menu-cosmetics.webp)

| Area | Modules |
| --- | --- |
| Moving players around | `navigator`, `queue`, `spawn` |
| Things to do in the lobby | `cosmetics`, `parkour`, `friends`, `leaderboards` |
| Economy and rewards | `points`, `shop`, `rewards`, `voterewards` |
| Lobby behaviour | `utilities`, `protections`, `customitems`, `customgui` |
| Presentation | `scoreboard`, `tab`, `chatformat`, `announcer` |
| Running the server | `core`, `social`, `maintenance` |

The [module reference](/docs/hub/modules) covers each one.

## Requirements

- Paper 1.13.2 or newer (tested through 26.x), or Folia 1.19.4+
- Java 8 or newer. Folia itself needs Java 17+
- A BungeeCord or Velocity proxy if you want server switching and the queue. On Velocity, set `bungee-plugin-message-channel = true`

Optional integrations are picked up when present:

| Plugin | Used for |
| --- | --- |
| PlaceholderAPI | Placeholders in chat, scoreboard, tab, items, menus and messages, plus GlacierHub's own expansions |
| ajQueue | The navigator hands players to ajQueue instead of the built-in queue |
| Votifier / NuVotifier | Vote rewards and Vote Parties |
| LuckPerms | Not required, but the bundled shop entries grant cosmetics with `lp` commands. Swap in your own permission plugin's command if you use another |

FastInv, the MySQL and MongoDB drivers and HikariCP are bundled and relocated inside the JAR. SQLite is bundled too, but the server's own copy is used when it has one.

## Folia

GlacierHub detects Folia on startup and moves to region schedulers. Every module behaves the same except the sidebar scoreboard: Folia has no scoreboard API, so that module stays off there and the console says so once. The tab header and footer still work.

## Where to go next

1. [Install it](/docs/hub/installation) and pick a storage backend.
2. Skim [configuration](/docs/hub/configuration) to see how files are laid out.
3. Set up the [navigator and queue](/docs/hub/navigator-and-queue) for your servers.
4. If you run GlacierStaff too, read [running both plugins](/docs/network/together).

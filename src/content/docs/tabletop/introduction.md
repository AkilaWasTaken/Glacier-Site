---
title: Introduction
description: What GlacierTabletop does, how a match works and what it needs.
product: tabletop
section: Start
order: 1
---

GlacierTabletop adds twelve board, card and dice games to Paper and Folia, played player against player. The board opens on a big screen in front of the player. They look at a square, click, and the piece slides over. There's no chest menu, and players don't download a resource pack.

It ships as a single JAR with 16 modules: one per game, plus tables, economy, stats and core. Every module except Core can be turned on or off while the server runs.

GlacierTabletop is free and open source. Download it on [BuiltByBit](https://builtbybit.com/resources/glaciertabletop-games-in-minecraft.149833/) or read the code on [GitHub](https://github.com/AkilaWasTaken/GlacierTabletop).

## Where players start

![Browsing the games, then opening one](/clips/tabletop-menu.mp4)

Players only need `/games`. The screen has three pages:

| Page | What's on it |
| --- | --- |
| Games | All twelve games. Click one to pick a stake, open a table or challenge someone nearby |
| Tables | Every open table and every running match. Click to join or watch |
| Record | Wins, streaks and ratings per game, and the ten best players |

![The Tables page: pick a match and watch it](/clips/tabletop-tables.mp4)

Look at something and click to use it. Left and right click do the same. Sneak closes the screen.

## How a match works

![The last moves of a chess match](/clips/tabletop-chess.mp4)

1. **Finding someone.** A player opens a table and others join it, or they invite one player.
2. **The stake.** If the table has one, it's taken from every player when the match starts. See [stakes](/docs/tabletop/stakes).
3. **Playing.** The players sit where they were standing. Each one has their own screen, so cards and ships stay private.
4. **The clock.** A missed turn is played for you. Miss two in a row and you're out.
5. **The end.** The winner gets the pot, ratings move, and both players can click Rematch. The other player gets the first move.

Sneaking twice leaves a match, and so do teleporting, changing worlds and disconnecting. In a match for two, that gives your rival the win.

## Requirements

- Paper 1.20.6 or newer, or Folia
- Java 21 or newer

Optional, used when present:

| Plugin | Used for |
| --- | --- |
| GlacierShards, Vault or PlayerPoints | Stakes |
| PlaceholderAPI | [Placeholders](/docs/tabletop/placeholders) |

## Where to go next

1. [Install it](/docs/tabletop/installation) and place a table in your spawn.
2. See the [twelve games](/docs/tabletop/games) and their options.
3. Set the [stake limits and fee](/docs/tabletop/stakes).

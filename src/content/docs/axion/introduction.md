---
title: Introduction
description: What Axion is, how it differs from Folia and Paper, and what it needs.
product: axion
section: Start
order: 1
---

Axion is a Minecraft 26.3 server. It's Folia or Paper with more than a hundred performance patches on top, and an in-game menu that tells you why the server lags. You run it instead of Folia or Paper, not next to them. Your world, configs and plugins stay as they are.

Gameplay stays vanilla. Most patches give exactly the same results with less work: loops instead of streams, fewer copies, lookups done once instead of every tick. The few that change how mobs behave can be switched off, and three of them are off until you turn them on.

## Two editions

| Edition | Built on | Pick it when |
| --- | --- | --- |
| Axion | Folia | You want the world split into regions that tick on several CPU cores |
| Axion Paper | Paper | You want one main thread and every Paper plugin, with the same patches |

`Axion-26.3.jar` holds both and starts the one you pick in `axion-loader.yml`. Switching is safe, because both editions read the same worlds and configs. [Choosing an edition](/docs/axion/editions) goes through the trade-offs.

## What's different

- **Spare cores help busy areas.** Entity tracking, chunk packets and activation range checks run on helper threads during the tick. The tick still waits for them, so plugins see things happen in the same order as before.
- **Less wasted work.** Nearby-player checks look at a few chunks around a spot instead of at everyone online. Plugin events nobody listens to aren't built. Pathfinding, spawning, villagers and pushing repeat less work.
- **Far-away mobs think less often.** A mob 32 blocks from the nearest player runs its AI every 4 ticks instead of every tick. Mobs that are fighting still think every tick.
- **More region threads** on the Folia edition, so busy regions don't wait for a free thread.
- **A server menu.** `/axion` shows how the server is doing in plain words and points at the cause of lag.

[What makes it faster](/docs/axion/performance) has the numbers, and how they were measured.

## Requirements

- Java 25
- A machine with at least 4 cores gets the most out of the helper threads. With 2 cores or fewer they don't start, and everything else still works

Axion doesn't check for updates and doesn't call home.

## Where to go next

1. [Install it](/docs/axion/installation).
2. Open [the `/axion` menu](/docs/axion/menu) on your server.
3. Look through [the settings](/docs/axion/configuration). The defaults are fine for most servers.
4. Running Paper plugins on Folia? Read [Paper plugins on Folia](/docs/axion/paper-plugins) first.

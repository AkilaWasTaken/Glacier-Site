---
title: The /axion menu
description: Reading the server menu, lag spikes, busy regions, crowded chunks and the live overlay.
product: axion
section: Guides
order: 2
label: Server menu
---

`/axion` opens a menu that tells you how the server is doing without a profiler. Everything in it is also a chat command, so it works from the console too.

You need `axion.command`. Operators have it by default.

## The main menu

![Looking around the main menu](/clips/axion-menu.mp4)

| Item | What it shows |
| --- | --- |
| Performance | TPS and time per tick. On the Folia edition: the slowest and busiest region, and how many tick threads are busy |
| Memory & CPU | Server memory, the machine's memory, CPU use and uptime |
| Health Check | Problems Axion can spot on its own, with what to do about each |
| Lag Spikes | The most recent slow ticks |
| Regions | The busiest regions (worlds on the Paper edition), slowest first |
| Entities | The most common entity types and the most crowded chunks |
| Live Overlay | Turns the hotbar overlay on or off |

Click a region, spike or chunk to teleport there and see what's going on.

## The health check

![Click Health Check and the advice lands in chat](/shots/axion/health-chat.webp)

It looks for the usual causes of lag and says what to do in a sentence:

- The machine is almost out of RAM, or swapping heavily
- `-Xmx` is small for the number of players online
- Memory is nearly full even after garbage collection
- Long garbage-collection pauses in the last minute
- Something else on the machine is using the CPU
- Tick threads are nearly all busy (Folia edition)
- TPS is low

When nothing is wrong it says so: `Health check » nothing to worry about.`

## Lag spikes

Any tick that takes 100 ms or longer is recorded as a spike. `/axion spikes` lists them newest first: when it happened, how long it took, where, and whether it was mostly memory cleanup or server work. That last part tells you whether to look at memory or at what's happening in that spot.

![One spike: how long it took, the cause and where it happened](/shots/axion/spikes.webp)

Spikes are also written to `logs/axion/spikes-<date>.log`, so you can look back after a restart. The threshold and how many spikes are kept are under `monitoring:` in [the config](/docs/axion/configuration#monitoring).

## Regions and entities

`/axion regions` lists the ten busiest regions with their tick time, chunks, entities and players. On the Paper edition it lists worlds instead.

![A region with 201 players in it](/shots/axion/regions.webp)
![The most crowded chunk, and what's in it](/shots/axion/entities.webp)

`/axion entities` counts every loaded entity and lists the most crowded chunks, with what's in them, such as `mostly 412 cow`. On the Folia edition each region counts its own entities on its own thread, so the count doesn't stall the server.

## The overlay

`/axion overlay` puts a line above your hotbar with your region's TPS and tick time, the entities within 48 blocks and your ping. Run it again to turn it off. It's for players only.

![The overlay above the hotbar](/shots/axion/overlay.webp)

The refresh rate and the radius are under `overlay:` in the config.

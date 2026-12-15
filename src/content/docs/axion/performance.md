---
title: What makes it faster
description: Where Axion saves time, and the numbers from a side-by-side test with Folia.
product: axion
section: Guides
order: 4
---

## The test

Stock Folia and Axion were built from the same Folia commit and run on the same machine, with the same world seed and settings:

- Ryzen 7 5800X, 4 GB heap
- A farm world: 20 players, 1,200 animals, 200 villagers, rows of hoppers and 1,000 items on the ground
- The median of 12 readings over 3 minutes

| | Folia | Axion | |
| --- | --- | --- | --- |
| Time per tick, busiest region | 24.4 ms | 15.7 ms | 36% less |
| CPU used by the whole server | 0.51 cores | 0.41 cores | 20% less |
| TPS | 20 | 20 | |

Both held 20 TPS. The difference is the room left over. A tick has 50 ms, and Axion finished the same work with 8.7 ms more to spare in every tick, for more players, more mobs or heavier plugins.

In a second run, 200 players walked around one spot, so they all shared one region. Axion held 20 TPS at 14.5 ms per tick. That run wasn't repeated on stock Folia, so there's no comparison for it.

Your numbers depend on your hardware, your world and your plugins. Run `/axion status` before and after switching to see your own.

## Where the time goes

### Helper threads

Some of the heaviest work in a tick is the same calculation repeated for every entity. Axion spreads three of these over helper threads while the tick thread keeps working:

- **Entity tracking.** Working out which players can see which entities, and building the movement and metadata packets.
- **Chunk packets** for players who join, teleport or fly into new terrain. They're still sent in order.
- **Activation range.** Finding the entities around each player.

The tick waits for the helpers before it moves on, so the results land in the same order as before and plugins can't tell the difference. The helpers only start when there's enough work to be worth it, such as 128 tracked entities in a tick.

### Players found by chunk, not by list

Vanilla often answers "is a player nearby?" by looping over every player in the world. Axion asks the player lists Folia already keeps per chunk instead, and picks the smallest one that covers the distance. Mob targeting, spawners, spawning, particles, explosions and fire spread all use it, and so do sounds on the Paper edition.

### Events nobody listens to

Bukkit builds an event object for every move, jump, block change, redstone update and more, even when no plugin listens. Axion checks first and skips the event when nobody's registered for it. With a plugin listening, the event fires as usual.

### Mobs that are far away

A mob more than 12 blocks from every player runs its AI less often, from every 2 ticks at 23 blocks to every 4 at 32 blocks, and at most every 20 ticks. It still moves, falls and takes damage every tick, and a mob with a target thinks every tick. Wardens, withers and the ender dragon are never slowed down.

### Many small things

Most of the patches are small: a list reused instead of copied, a value worked out once instead of every tick, a loop instead of a stream. Each saves little, but they run millions of times an hour. None of them changes what the game does.

## What's off by default

Three settings change how mobs behave, so they wait for you to turn them on:

- `villager-lobotomy`: villagers boxed in at a trading hall stop running their brain, and still restock.
- `crowd.ai`: in a chunk with 24 or more mobs, mobs think every 3 ticks.
- `crowd.pushing`: in the same chunks, mobs push each other every 2 ticks. Cramming damage still works.

They help most on servers with packed mob farms. See [the config](/docs/axion/configuration#optimizations).

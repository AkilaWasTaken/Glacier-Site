---
title: Configuration
description: Every setting in axion.yml, axion-loader.yml and axion-compat.yml.
product: axion
section: Reference
order: 1
---

Axion has three files. The server writes each one with comments on the first start.

| File | What it's for | Applies |
| --- | --- | --- |
| `config/axion.yml` | Monitoring, the overlay and every optimisation | `/axion reload`, except where noted |
| `axion-loader.yml` | Which edition the loader starts | Restart |
| `config/axion-compat.yml` | The Paper plugin bridge (Folia edition) | Restart |

When an update adds a setting, it's added to your file with its default, and the values you changed are kept.

## axion.yml

### monitoring

| Setting | Default | What it does |
| --- | --- | --- |
| `spike-threshold-ms` | `100` | A tick at least this long counts as a lag spike. On the Folia edition, a region tick |
| `spike-history` | `100` | How many recent spikes are kept in memory |
| `log-spikes` | `true` | Also write every spike to `logs/axion/spikes-<date>.log` |

### overlay

| Setting | Default | What it does |
| --- | --- | --- |
| `update-interval-ticks` | `10` | How often the `/axion overlay` line refreshes. 20 ticks is a second |
| `nearby-radius` | `48` | The radius in blocks for the "entities nearby" count |

### optimizations

Every optimisation can be turned off on its own. The ones that give the same results as vanilla only need turning off to rule them out while you track down a problem, or for a plugin that depends on vanilla's exact code. If something looks off, turn the matching switch off, run `/axion reload` and check again.

**Helper threads**

| Setting | Default | What it does |
| --- | --- | --- |
| `parallel-tracker.enabled` | `true` | Entity tracking runs on helper threads during the tick |
| `parallel-tracker.threads` | `-1` | How many helpers. `-1` is a quarter of the cores, at most 8, and none on 2 cores or fewer. `0` turns the helpers off, chunk sends included. Needs a restart |
| `parallel-tracker.min-entities` | `128` | Tracked entities a tick needs before the helpers are used |
| `parallel-chunk-sends.enabled` | `true` | Chunk packets are built on the helpers and still sent in order |
| `parallel-chunk-sends.min-chunks` | `4` | Chunk sends a tick needs before the helpers are used |
| `parallel-activation.enabled` | `true` | Activation range searches run on the helpers, with 4 or more players in a region |

**Finding players**

| Setting | Default | What it does |
| --- | --- | --- |
| `player-index.enabled` | `true` | Nearby-player checks use the per-chunk player lists instead of every player online |
| `player-index.smallest-list` | `true` | Use the smallest list (3 or 10 chunks) that covers the search |
| `player-index.refresh-on-chunk-change-only` | `true` | Update a player's entries when they change chunk, not when they move up or down |

**Skipping work**

| Setting | Default | What it does |
| --- | --- | --- |
| `skip-unused-events` | `true` | Bukkit events with no listener aren't built. Plugins that listen get them as usual |
| `path-type-cache` | `true` | Each block state remembers its pathfinding type. A datapack reload that changes tags resets it |
| `block-update-recipient-cache` | `true` | Reuse a chunk's list of players to send block updates to, until someone starts or stops watching it |
| `zombie-reinforcements-in-loaded-chunks-only` | `true` | Zombie reinforcements skip spots in unloaded chunks instead of loading them |
| `advancement-item-index` | `true` | When a slot changes, only the advancements for that item are tested, not all of them |

**Mobs far away**

| Setting | Default | What it does |
| --- | --- | --- |
| `dynamic-activation.enabled` | `true` | Mobs far from players run their AI less often |
| `dynamic-activation.start-distance` | `12` | Blocks from the nearest player before a mob slows down |
| `dynamic-activation.max-interval` | `20` | The most ticks between two AI runs |
| `dynamic-activation.distance-shift` | `8` | How fast the interval grows with distance. The interval is distance squared shifted right by this |
| `dynamic-activation.excluded` | warden, wither, ender dragon | Mob types that always think every tick |

**Villagers** (off by default)

| Setting | Default | What it does |
| --- | --- | --- |
| `villager-lobotomy.enabled` | `false` | Villagers that can't walk anywhere stop running their brain and only restock, twice a day as usual |
| `villager-lobotomy.check-interval` | `100` | Ticks between checks of whether a villager is boxed in |
| `villager-lobotomy.only-trade-locked` | `true` | Only villagers that have traded at least once, so new ones can still find a job |

A lobotomised villager doesn't look around, sleep or gossip. Let it out and it wakes up at the next check.

**Crowds** (off by default)

For servers where lots of players and mobs end up in one spot. They all share one region thread there, and most of its time goes to mob AI and mobs pushing each other.

| Setting | Default | What it does |
| --- | --- | --- |
| `crowd.min-mobs-in-chunk` | `24` | A mob counts as crowded when its chunk holds this many mobs. Counted once a second |
| `crowd.ai.enabled` | `false` | Crowded mobs run their AI every few ticks |
| `crowd.ai.interval` | `3` | Ticks between AI runs for crowded mobs |
| `crowd.pushing.enabled` | `false` | Crowded mobs push their neighbours every few ticks |
| `crowd.pushing.interval` | `2` | Ticks between pushes |

Crowded mobs still move, fall and take damage every tick. A mob with a target, or of an excluded type, still thinks every tick, and a mob over the `max-entity-cramming` limit still pushes and takes cramming damage every tick.

### network

| Setting | Default | What it does |
| --- | --- | --- |
| `consolidate-tick-flushes` | `true` | Merge network flushes for packets sent during the tick, not only while reading. New connections only |
| `batch-packet-writes` | `true` | Folia edition: hand a player's packets from one tick to the network thread in one go |

## axion-loader.yml

```yaml
edition: folia
check-plugins: true
```

| Setting | Default | What it does |
| --- | --- | --- |
| `edition` | `folia` | `folia` or `paper`. For a single start, `--edition=paper` or `-Daxion.edition=paper` overrides it |
| `check-plugins` | `true` | With the Folia edition, list plugins in `plugins/` that don't declare Folia support |

## axion-compat.yml

```yaml
enabled: false
owner-call-timeout-ms: 5000
```

| Setting | Default | What it does |
| --- | --- | --- |
| `enabled` | `false` | Load Paper plugins on the Folia edition through the bridge |
| `owner-call-timeout-ms` | `5000` | How long a bridged call waits for the region thread before it fails. Between 50 and 30000 |

[Paper plugins on Folia](/docs/axion/paper-plugins) explains what the bridge can and can't do.

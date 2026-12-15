---
title: Choosing an edition
description: The Folia edition and the Paper edition, what each is good at and how to switch.
product: axion
section: Guides
order: 1
label: Editions
---

Both editions have the same performance patches and the same `/axion` menu. The difference is underneath: how the world is ticked, and which plugins can run.

## The Folia edition

Folia splits the world into regions. Players who are far apart end up in different regions, and each region ticks on its own thread, so a big server uses several CPU cores instead of one.

Pick it when:

- Your players spread out over a large map, as on most survival servers
- Your machine has cores to spare
- Your plugins support Folia, or you're happy to try the [bridge](/docs/axion/paper-plugins) for the ones that don't

Players standing together share one region, and that region runs on one thread. Axion helps there too, by moving tracking and chunk packets onto helper threads, but a crowd at spawn is still one region.

## The Paper edition

One main thread, like any Paper server. Every Paper plugin runs as it always has.

Pick it when:

- You rely on plugins that don't support Folia and don't work through the bridge
- Your players mostly play in one place, such as a hub, a minigame or a small SMP
- You're coming from Paper and want the speed-up without changing how the server works

## Side by side

| | Folia edition | Paper edition |
| --- | --- | --- |
| Ticks on | One thread per region | One main thread |
| Plugins | Folia plugins, Paper plugins through the bridge | Every Paper plugin |
| Helper threads for tracking and chunk packets | Yes | Yes |
| More region threads by default | Yes | Not needed |
| `/axion regions` lists | The busiest regions | Your worlds |

## Switching

Change `edition:` in `axion-loader.yml` and restart. Both editions read the same worlds, `server.properties`, Paper configs and `config/axion.yml`, so nothing has to be converted.

Plugins are the part to check. A plugin that only supports Paper won't load on the Folia edition unless the bridge is on. A Folia plugin usually runs fine on the Paper edition.

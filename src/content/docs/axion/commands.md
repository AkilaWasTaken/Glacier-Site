---
title: Commands and permissions
description: The /axion command, its subcommands, and the one permission it needs.
product: axion
section: Reference
order: 2
label: Commands
---

Axion adds one command, `/axion`. Every vanilla, Paper and Folia command works as before.

## /axion

| Command | Does |
| --- | --- |
| `/axion` | Open the [server menu](/docs/axion/menu). From the console, it lists the subcommands |
| `/axion status` | Speed, tick time, players, uptime, lag spikes and memory in a few lines |
| `/axion regions` | The ten busiest regions, slowest first. Worlds on the Paper edition |
| `/axion entities` | The most common entity types and the most crowded chunks |
| `/axion spikes` | Recent lag spikes, newest first |
| `/axion overlay` | Turn the hotbar overlay on or off. Players only |
| `/axion reload` | Read `config/axion.yml` again |
| `/axion help` | List the subcommands |

Tab completion covers the subcommands.

## Permissions

| Permission | Gives | Default |
| --- | --- | --- |
| `axion.command` | `/axion` and every subcommand | Operators |

Axion has no other permissions. Everything else is controlled by the Paper, Folia and vanilla permissions you already use.

## Other commands worth knowing

| Command | What it tells you on Axion |
| --- | --- |
| `/version` | Which Axion and which edition is running, for example `Axion 1.0.0 (Folia edition) for Minecraft 26.3` |
| `/tps` | On the Folia edition, the lowest, median and highest region TPS |
| `/mspt` | Tick times, and on the Folia edition how busy the tick threads are |
| `/spark profiler` | The bundled profiler, for when `/axion` points at a region and you want to know exactly what's slow in it |

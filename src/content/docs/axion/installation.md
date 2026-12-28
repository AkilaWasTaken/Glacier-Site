---
title: Installation
description: Install Axion 1.0.0, pick an edition and check it's running.
product: axion
section: Start
order: 2
---

## Install

1. Stop the server and make a backup of the world.
2. Install Java 25 if you don't have it yet. `java -version` should print 25.
3. Download `Axion-26.3.jar` from [BuiltByBit](https://builtbybit.com/resources/axion-folia-paper-fork-optimized.145927/) and put it in the server folder, next to your old server jar.
4. Start it the way you started Folia or Paper, with the new jar name:

```bash
java -Xms4G -Xmx4G -jar Axion-26.3.jar --nogui
```

5. Accept the Minecraft EULA in `eula.txt` if this is a new server, and start it again.

The first start creates three files:

| File | What it's for |
| --- | --- |
| `axion-loader.yml` | Which edition starts. Folia unless you change it |
| `config/axion.yml` | Axion's settings |
| `config/axion-compat.yml` | The Paper plugin bridge. Folia edition only, and off by default |

The loader unpacks the edition it starts into `cache/axion/`. Leave that folder alone. The loader copies the jar there again whenever it's missing or out of date.

## Coming from Folia or Paper

Swap the jar and keep everything else. Your worlds, `server.properties`, the Paper and Folia configs and your plugins all carry over.

- From **Folia**, keep the default `edition: folia`.
- From **Paper**, set `edition: paper` in `axion-loader.yml` before the first start, or your Paper-only plugins won't load. You can try the Folia edition later.

To go back, start your old jar again. Axion doesn't change the world format.

## Picking the edition

Edit `axion-loader.yml`:

```yaml
edition: folia   # or: paper
```

and restart. To try the other edition once without editing the file, add `--edition=paper` or `--edition=folia` to the start command.

You can also run an edition jar directly. `Axion-Folia-26.3.jar` and `Axion-Paper-26.3.jar` are the same servers without the loader, if your host only takes one specific jar.

## Checking it worked

```text
version
axion status
tps
```

`version` should print `Axion 1.0.0 (Folia edition) for Minecraft 26.3` or the Paper edition's line. `axion status` gives the speed, tick time, players and memory in one go.

## When something's wrong

| What you see | Check |
| --- | --- |
| `Axion needs Java 25 or newer` on start | The server is running an older Java. Point your start script or panel at Java 25 |
| A plugin says it isn't supported on Folia | It was written for Paper. Use the Paper edition, or turn on the [bridge](/docs/axion/paper-plugins) |
| The loader lists plugins on start | With `check-plugins: true`, it names plugins in `plugins/` that don't declare Folia support. It's a warning, nothing is removed |
| `/axion` says you don't have permission | You need `axion.command`. Operators have it |
| Settings changes don't show | Run `/axion reload`. The helper thread count needs a restart |

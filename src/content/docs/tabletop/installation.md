---
title: Installation
description: Install GlacierTabletop 1.0.0, play a first match and place a table.
product: tabletop
section: Start
order: 2
---

## Install

1. Stop the server.
2. Download `GlacierTabletop-1.0.0.jar` from [BuiltByBit](https://builtbybit.com/resources/glaciertabletop-games-in-minecraft.149833/) and put it in `plugins/`.
3. Start the server. The configs are created in `plugins/GlacierTabletop/`.

The console says which currency stakes use:

```text
[GlacierTabletop] Stakes are paid with vault.
```

If it finds none, every table plays free.

## A first match

![Challenging someone nearby](/shots/tabletop/challenge.webp)

1. Type `/games`, look at a game and click it.
2. Pick a stake, or leave it on Free.
3. Click **Open a table**. Everyone who can play sees a line in chat they can click.
4. The match starts when the table is full. In Poker and Pig Dice you can start earlier, once two players sit.

## Tables in the world

Look at a block within six blocks and run `/tabletop place chess`. The block becomes a table: it gets a floating sign with the open tables and running matches, and right-clicking it opens that game.

![A chess table in the world](/shots/tabletop/table.webp)

While it's a table, the block can't be blown up, burned or pushed, and only players with `glaciertabletop.manage.tables.edit` can break it. `/tabletop remove` or breaking the block turns it back.

## When something's wrong

| What you see | Check |
| --- | --- |
| Every table plays free | No currency was found, or `provider` in `modules/economy.yml` names a plugin that isn't installed |
| "This game is switched off" on a sign | The game is off in `modules.yml` |
| A player can't sit down | They were in a fight less than `combat-wait` ago, or they're already at another table |
| A game is locked for someone | They need `glaciertabletop.play.<game>` |
| A module didn't start | `/glaciertabletop status` says why |

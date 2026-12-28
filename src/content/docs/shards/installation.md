---
title: Installation
description: Install GlacierShards 1.0.0, make your first zone and open the shop.
product: shards
section: Start
order: 2
---

## Install

1. Stop the server.
2. Download `GlacierShards-1.0.0.jar` from [BuiltByBit](https://builtbybit.com/resources/glaciershards-custom-currency-system.143518/) and put it in `plugins/`. Install WorldGuard too if you want zones to follow regions you already have, and DecentHolograms for leaderboard, boost and zone holograms.
3. Start the server once to generate the configs.
4. Edit the files in `plugins/GlacierShards/`.
5. Run `/glaciershards reload all`.

## Your first zone

1. Stand in your AFK area and run `/shardzone wand`.
2. Left-click one corner and right-click the opposite corner.
3. Run `/shardzone create spawn 1 60s`. Players inside now earn 1 shard every minute.
4. Walk in. The bossbar shows the zone and the countdown.
5. Run `/shards` to open the shard menu, and `/shardshop` to see the bundled shop.

Using WorldGuard already? Skip the wand and run `/shardzone region spawn <your-region>` instead.

> [!NOTE]
> The bundled `perks` shop page runs LuckPerms and crate commands as examples. Change them to match your server before players can reach it.

## First things to set

### Permissions

Players get `glaciershards.members`, which covers earning, paying, notes, the shop, the leaderboard, history and the daily reward. Admins get `glaciershards.admin` (op by default), which includes it. The full list is on the [commands page](/docs/shards/commands#all-permissions).

Rank multipliers are permissions too. Give your VIP group `glaciershards.multiplier.vip` for x1.5, or add your own under `multipliers:` in `modules/zones.yml`.

### The currency name

Shards are called Shard and Shards. To call them Gems, or anything else, change `currency.singular` and `currency.plural` in `modules/wallet.yml`. Set `compact: true` to show `1.2k` instead of `1,200`.

### Limits

With no limits, a server that never sleeps keeps printing shards. Two settings in `modules/zones.yml` help:

- `daily-limit` caps what one player can earn from zones per day.
- `max-accounts-per-ip` stops a player parking alts in the zone. Only the account that walked in first earns.

## Storage and networks

SQLite works with no setup. Balances, history, shop limits, daily earnings, reward streaks, unredeemed notes and the running boost are saved there. To share balances between servers, point every server at the same MySQL or MongoDB database. A player's balance is read again each time they join. Zones stay in each server's own `zones.yml`. See [shared storage](/docs/network/storage).

## Checking it worked

![Every module running](/shots/shards/status.webp)

```text
/glaciershards status
/shardzone status
/shards balance
```

## When something's wrong

| What you see | Check |
| --- | --- |
| No bossbar inside a zone | The player needs `glaciershards.members.zones.earn`, and spectators don't earn. `/shardzone status` says why |
| `/shardzone region` says WorldGuard isn't there | WorldGuard has to be installed and enabled before GlacierShards starts |
| A VIP earns the normal amount | They need the multiplier permission. `/shardzone status` shows their rank, boost and total multiplier |
| "Your wallet is full" in the bar | The player is at `max-balance` in `modules/wallet.yml`. Zones pay again once they spend some |
| "Daily limit reached" in the bar | `daily-limit` in `modules/zones.yml`. It resets at midnight in `time-zone` from `settings.yml` |
| Shop changes don't show | Run `/glaciershards reload shop` after editing `shops/` |
| A shop slot is empty | The layout uses a key that isn't under `items:`. The console names it on reload |
| Balances differ between servers | Every server needs the same MySQL or MongoDB database in `storage.yml` |

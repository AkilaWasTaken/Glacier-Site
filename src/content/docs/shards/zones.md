---
title: Zones and payouts
description: Box and WorldGuard zones, payouts, multipliers, boosts, milestones, limits and the zone editor.
product: shards
section: Guides
order: 1
label: Zones and payouts
---

Zones are saved in `plugins/GlacierShards/zones.yml`. Make them in-game with the wand and `/shardzone`, or edit the file by hand and run `/glaciershards reload zones`. Saving from the game rewrites the file without its comments.

## Making a zone

![Setting the payout in the zone editor](/shots/shards/zone-editor.webp)

### A box

1. `/shardzone wand` gives you the wand. Left-click one corner, right-click the opposite one. `/shardzone pos1` and `pos2` do the same from where you stand.
2. `/shardzone create <zone> [amount] [interval]` makes the zone. Leave out the amount and interval to use `defaults` from `modules/zones.yml`.
3. `/shardzone resize <zone>` moves an existing zone to a new selection.

Both corners are inside the zone.

### A WorldGuard region

```text
/shardzone region afk afk 2 30s
```

This pays everyone inside the `afk` region of the world you're standing in. The region can be any shape WorldGuard supports. If WorldGuard is removed later, the zone stops paying until it's back.

## What a zone holds

```yaml
zones:
  spawn:
    name: "&#A0B4C8&lSpawn AFK"
    world: "world"
    min: [ -12, 64, -12 ]
    max: [ 12, 72, 12 ]      # or region: "afk" instead of min and max
    amount: 1
    interval: 60s
    priority: 0
    enabled: true
    permission: ""
    icon: "PRISMARINE_SHARD"
    commands: [ ]
```

| Option | Means |
| --- | --- |
| `amount` | Shards per payout, before multipliers |
| `interval` | Time inside for one payout |
| `priority` | Where zones overlap, the highest the player can use wins |
| `permission` | Needed on top of the earn permission. Empty lets everyone in |
| `icon` | What the zone shows in the zone list and browser |
| `commands` | Console commands run on every payout. `{player}`, `{uuid}`, `{amount}` and `{zone}` (the zone's ID) are filled in |

Change any of these with `/shardzone set <zone> <amount|interval|priority|permission|name|icon> <value>`. `permission none` clears the permission.

## Overlapping zones

Say a small `vip-corner` sits inside `spawn`, with priority 5 and a `vip.afk` permission.

- A VIP in the corner earns from `vip-corner` only.
- A player without `vip.afk` in the same spot earns from `spawn`. Zones a player can't use are skipped, not blocking.
- Walking from one zone into another starts the new zone's timer.

## Coming back

A player who steps out and returns to the same zone within `progress-grace` (30 seconds) keeps their timer. Set it to `0` to restart every time. The grace only applies to the zone they left.

## Multipliers and boosts

![A boost, announced in chat](/shots/shards/boost.webp)

```yaml
multipliers:
  vip:
    permission: "glaciershards.multiplier.vip"
    value: 1.5
  mvp:
    permission: "glaciershards.multiplier.mvp"
    value: 2.0
```

The highest multiplier a player has applies. They don't add up.

`/shardzone boost 2 1h` doubles every zone for an hour, on top of rank multipliers. Everyone is told when it starts and ends, the bossbar shows it, and it survives a restart. `/shardzone boost stop` ends it early. `boosts.max-multiplier` caps what the command accepts. With MySQL or MongoDB, the boost reaches every server sharing the database within 10 seconds.

Shards are whole numbers. The part of a multiplied payout below one shard is kept and added to the next one, until the player leaves the server.

## Milestones

```yaml
milestones:
  30m: 5
  1h: 15
  2h: 40
```

Bonus shards for staying in one zone. Each pays once per visit, on top of normal payouts. Stepping out and back within the grace still counts as staying. Multipliers and boosts don't apply to milestones. The daily limit does. Remove them all for no bonuses.

## Limits

| Option | Does |
| --- | --- |
| `daily-limit` | Shards one player can earn from all zones per day, across every server sharing the database. Days follow `time-zone` in `settings.yml`. Payments, staff changes and other plugins don't count |
| `max-accounts-per-ip` | Accounts from one IP address that earn at the same time. Whoever walked in first keeps earning. The rest see a notice in the bossbar |
| `ignored-gamemodes` | Game modes that don't earn. `SPECTATOR` by default |

With a `max-balance` in `modules/wallet.yml`, payouts and milestones are cut down to what still fits, and a full wallet stops payouts until the player spends some. The bossbar says so.

## What players see

![Standing in a zone: the title and the boss bar](/shots/shards/why-bossbar.webp)

| Option | Shows |
| --- | --- |
| `display.bossbar` | The zone, the next payout and a countdown |
| `display.action-bar` | The same above the hotbar. Used anyway when the bossbar is off |
| `display.titles` | A title when a player walks in or out |
| `display.chat-on-payout` | A chat line on every payout |
| `display.leave-summary` | "You earned 62 Shards in Spawn AFK over 1h 2m" on the way out |

Sounds and particles for payouts, entering, leaving and milestones are under `effects`.

`/shardzone status` puts it in one line:

```text
✦ Earning in Spawn AFK » +2 Shards in 12s. Today » 90 Shards
✦ Rank » x1.5 · Boost » x1 · Total » x1.5
```

## Menus

`/shardzone browse` is for players. It lists every open zone with what it pays them after their rank and the boost, how many players are inside, and which ones need a permission. With `browser.teleport: true`, clicking a zone takes them there.

![The zone list with your own multiplier](/shots/shards/zone-browse.webp)

`/shardzone menu` is for staff. It lists every zone with its payout and how many are inside. Left-click to edit, right-click to teleport. The editor changes amount, interval and priority with clicks (shift-click for bigger amount and interval steps), toggles the zone, renames it and sets its permission from chat, outlines it with particles, teleports you there and deletes it with a double click.

Everything in the editor is also a command. See [commands](/docs/shards/commands#zones).

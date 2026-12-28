---
title: Modules
description: All 8 GlacierShards modules, what each does and where to configure it.
product: shards
section: Reference
order: 1
---

Each module has an ID, a config file at `modules/<id>.yml` and a language file at `lang/en/<id>.yml`. Turn them on or off in `modules.yml` or from `/glaciershards modules`, and reload one with `/glaciershards reload <id>`.

When a module is off, its commands stay registered and answer with a "module disabled" message instead of vanishing from the command list.

## Defaults

All modules start enabled. `core` is always on and isn't listed.

![The module menu](/shots/shards/modules-menu.webp)

## Reference

| ID | Name | What it does | Guide |
| --- | --- | --- | --- |
| `core` | Core | `/glaciershards` help, module menu, status and reload | |
| `wallet` | Wallet | Balances, the shard menu, payments, shard notes and staff tools | [Wallet](/docs/shards/wallet-and-rewards#the-shard-menu) |
| `zones` | Zones | AFK zones, payouts, multipliers, boosts, milestones, the wand and the zone editor | [Zones and payouts](/docs/shards/zones) |
| `shop` | Shop | Menu pages to buy and sell for shards, with limits and confirms | [Shop pages](/docs/shards/shop) |
| `leaderboard` | Leaderboard | The richest players board, in a menu, in chat and in placeholders | [Leaderboard](/docs/shards/wallet-and-rewards#the-leaderboard) |
| `history` | History | Every change to a player's shards, with lifetime totals | [History](/docs/shards/wallet-and-rewards#history) |
| `rewards` | Rewards | A daily reward calendar with streaks and a join reminder | [Daily reward](/docs/shards/wallet-and-rewards#the-daily-reward) |
| `holograms` | Holograms | Leaderboard, boost and zone holograms, drawn by DecentHolograms | [Holograms](/docs/shards/holograms) |

## How they depend on each other

`wallet` holds the balances. `zones`, `shop`, `leaderboard`, `history` and `rewards` all pay or read through it, so keep it on.

| If this is off | Then |
| --- | --- |
| `wallet` | `/shards` replies that the module is off, zones show a paused bar and pay nothing, and the shop and daily reward tell players shards are turned off |
| `zones` | Players earn only from the daily reward, the shop's sell items, payments and staff |
| `history` | Changes aren't recorded and the lifetime totals stop counting |
| `leaderboard` | `/shardtop` replies that the module is off, and its placeholders are unregistered, so PlaceholderAPI shows them as typed |
| `shop`, `rewards`, `leaderboard`, `history` | Their buttons leave the shard menu |
| `leaderboard` or `zones` | Holograms showing them say the module is turned off (boost holograms need `zones`) |

Modules only reach each other through the [public API](/docs/shards/api) and Bukkit events. That's what lets you turn any of them off while the server runs.

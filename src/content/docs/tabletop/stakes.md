---
title: Stakes
description: The currency, when stakes are taken and returned, limits and the fee.
product: tabletop
section: Guides
order: 2
---

Stakes are optional. Without a currency plugin, or with `provider: none`, every table plays free.

## The currency

`provider` in `modules/economy.yml` picks it:

| Value | Pays with |
| --- | --- |
| `auto` | The first one installed: GlacierShards, then Vault, then PlayerPoints |
| `glaciershards` | Shards |
| `vault` | Money from any Vault economy |
| `playerpoints` | Points |
| `none` | Nothing. Every table plays free |

## When the money moves

Opening a table doesn't cost anything. The stake is taken from every player at the moment the match starts. If one of them can't pay, nobody is charged and the match doesn't start.

![Picking a stake, then challenging someone nearby](/clips/tabletop-stake.mp4)

![The winner takes the pot](/shots/tabletop/checkmate.webp)

| What happens | Where the stakes go |
| --- | --- |
| Somebody wins | The winner gets the pot, minus the fee |
| The match is a draw | Everyone gets their stake back |
| A player leaves, resigns or misses two turns in a row | They're out. In a match for two, the other player wins the pot |
| Staff run `/tabletop end` | Everyone gets their stake back |
| The game or the economy module is turned off | Everyone gets their stake back |
| The server stops or crashes | Everyone gets their stake back. After a crash that happens on the next start |

## Limits and the fee

```yaml
stakes:
  min: 10
  max: 100000
  limits:
    - permission: "glaciertabletop.stakes.vip"
      max: 500000

fee:
  percent: 5
  ranks:
    - permission: "glaciertabletop.fee.vip"
      percent: 2
```

- `limits` raises the maximum for ranks. A player gets the largest one they have permission for.
- `fee.percent` is the share of the pot the server keeps from the winner. It's 0 unless you change it.
- `fee.ranks` lowers the fee. A player pays the smallest one they have permission for.

Name the permissions whatever you like.

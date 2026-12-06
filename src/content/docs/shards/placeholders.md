---
title: Placeholders
description: The five PlaceholderAPI expansions GlacierShards registers.
product: shards
section: Reference
order: 3
---

With PlaceholderAPI installed, five modules register their own expansion while they're enabled.

## Wallet

| Placeholder | Value |
| --- | --- |
| `%glaciershards_balance%` | The player's balance, such as `1,250` |
| `%glaciershards_balance_formatted%` | With the currency name and colors |
| `%glaciershards_balance_raw%` | `1250`, a plain number for sorting |
| `%glaciershards_balance_compact%` | `1.2k` |
| `%glaciershards_balance_commas%` | `1,250`, even when `compact` is on |
| `%glaciershards_value%` | The same as `_balance` |
| `%glaciershards_currency%`, `_currency_singular` | `Shards`, `Shard` |

## Zones

| Placeholder | Value |
| --- | --- |
| `%glaciershardszone_name%`, `_id` | The zone the player is in |
| `%glaciershardszone_inside%` | `true` or `false` |
| `%glaciershardszone_zones%` | How many zones are open (paused ones aren't counted) |
| `%glaciershardszone_players%` | Players in the player's zone on this server |
| `%glaciershardszone_players_<zone>%` | Players in a named zone on this server, such as `_players_spawn` |
| `%glaciershardszone_next%` | Time to the next payout |
| `%glaciershardszone_next_seconds%` | The same in seconds |
| `%glaciershardszone_progress%` | Percent of the way to the next payout |
| `%glaciershardszone_payout%` | What the next payout is worth |
| `%glaciershardszone_multiplier%` | The player's rank multiplier |
| `%glaciershardszone_earned_today%`, `_daily_limit` | Today's zone earnings and the limit |
| `%glaciershardszone_boost%` | The running boost multiplier |
| `%glaciershardszone_boost_active%` | `true` or `false` |
| `%glaciershardszone_boost_time_left%` | Time until the boost ends |

## Leaderboard

| Placeholder | Value |
| --- | --- |
| `%glaciershardstop_<1-999>%` | A ready-made line: `1. Steve » 12,400 Shards` |
| `%glaciershardstop_<n>_name%`, `_uuid` | Who holds that position |
| `%glaciershardstop_<n>_balance%`, `_balance_raw`, `_balance_formatted` | Their balance as `12,400`, `12400`, or with the currency name and colors |
| `%glaciershardstop_rank%` | The player's own position |
| `%glaciershardstop_size%` | Players on the board |
| `%glaciershardstop_updated%` | How long ago the board was rebuilt |

## History

| Placeholder | Value |
| --- | --- |
| `%glaciershardshistory_earned%` | Shards earned in zones, ever |
| `%glaciershardshistory_spent%` | Shards spent in the shop |
| `%glaciershardshistory_sent%`, `_received` | Shards sent to and received from players |

Add `_raw` to any of them for a plain number.

## Rewards

| Placeholder | Value |
| --- | --- |
| `%glaciershardsrewards_streak%` | Days in a row the player has claimed |
| `%glaciershardsrewards_ready%` | `true` when today's reward is waiting |
| `%glaciershardsrewards_next_in%` | Time until the next reward opens |
| `%glaciershardsrewards_day%` | The calendar day of today's reward, claimed or waiting |
| `%glaciershardsrewards_reward%` | What today's reward pays, with the currency name and colors |

---
title: Placeholders
description: The three PlaceholderAPI expansions GlacierMarket registers.
product: market
section: Reference
order: 3
---

With PlaceholderAPI installed, three modules register their own expansion while they're enabled.

## Auctions

These follow the auction the player joined, or the only running one. They're empty when neither applies.

| Placeholder | Value |
| --- | --- |
| `%glaciermarket_running%` | How many auctions are running |
| `%glaciermarket_running_names%` | Their names, comma-separated |
| `%glaciermarket_joined%` | The auction the player joined |
| `%glaciermarket_auction%` | The player's auction, or the only running one |
| `%glaciermarket_participants%` | Players in it |
| `%glaciermarket_lot_item%` | The current lot. A mystery lot shows its cover name |
| `%glaciermarket_lot_number%`, `%glaciermarket_lot_count%` | Lot 2 of 5 |
| `%glaciermarket_phase%` | `preview`, `bidding` or `closed` |
| `%glaciermarket_highest_bid%` | The highest bid, in value |
| `%glaciermarket_highest_bidder%` | Who holds it |
| `%glaciermarket_bids%` | Bids on the current lot |
| `%glaciermarket_time_left%` | Time left in the current phase |
| `%glaciermarket_buy_now%` | The lot's buy-now price, empty when it has none |
| `%glaciermarket_reserve_met%` | `true` or `false` |
| `%glaciermarket_mystery%` | `true` or `false` |

## Scheduler

| Placeholder | Value |
| --- | --- |
| `%glaciermarketschedule_next_auction%` | The next scheduled auction |
| `%glaciermarketschedule_next_id%` | Its schedule ID |
| `%glaciermarketschedule_next_in%` | Time until it opens |
| `%glaciermarketschedule_next_time%` | When it opens, in `date-format` |

## History

| Placeholder | Value |
| --- | --- |
| `%glaciermarkethistory_wins%` | Lots the player won |
| `%glaciermarkethistory_spent%` | What they spent in total |
| `%glaciermarkethistory_spent_raw%` | The same as a plain number, for sorting |
| `%glaciermarkethistory_top_<1-99>_name%` | The buyer at that position |
| `%glaciermarkethistory_top_<1-99>_spent%`, `_wins` | Their totals |
| `%glaciermarkethistory_last_item%`, `_last_buyer`, `_last_price` | The latest sale |

---
title: Bidding and payments
description: Held bids, bid steps, auto-bid, buy-now, currencies and what happens when a winner can't pay.
product: market
section: Guides
order: 2
label: Bidding and payments
---

## Placing a bid

![Who bid, how much and how long ago](/shots/market/bidding.webp)

Players bid three ways:

- **The bidding menu** (`/bm` or the auctioneer NPC). Quick-bid buttons bid 1, 2, 5 or 10 steps above the minimum. The custom button asks for an amount in chat.
- **Chat**: `/bm bid 2500`. `2.5k`, `1m` and `12,345` all work.
- **The display stand**: click it to open the menu.

The menu shows the lot, the highest bid and bidder, the bid count, the time left, the last five bids with player heads, and what the lot last sold for. A big bid can ask for a second click: set `bid-buttons.confirm-above` in `modules/auctions.yml` to a value.

By default the top bidder can't raise their own bid. Set `bidding.allow-raising-own-bid: true` in an auction to allow it. A raise only takes the difference.

## Bid steps

The minimum raise can get bigger the longer a lot runs. This stops two players from raising by 1 coin for ten minutes:

```yaml
bidding:
  steps:
    - after: 0s
      increment: 100
    - after: 20s
      increment: "5%"
    - after: 60s
      increment: "10%"
```

`after` is time since bidding opened. `increment` is a fixed value or a percentage of the current bid. The first bid only has to meet the starting price.

## Auto-bid

`/bm autobid 25k` or the auto-bid button sets the most you're willing to pay. When someone outbids you, the plugin places the next bid for you, at the current minimum, as long as that's within your limit. You only get an outbid message once your limit has been passed.

![The auto-bid button](/shots/market/auto-bid.webp)

If two players both have auto-bid on, the plugin doesn't trade bids one step at a time. It places one bid for the player with the higher limit, one step above the other player's limit. Only the amount that was actually bid is held, not your whole limit.

Auto-bid lasts for one lot. It stops, with a message, when you log off, can't afford the next step, or someone goes past your limit. `/bm autobid off` or right-clicking the button turns it off. Server owners can remove it with `bid-buttons.auto-bid: false`.

## Buy-now

Lots with a `buy-now` price get a buy-now button (click it twice) and `/bm buynow`. Paying the price ends the lot straight away. A normal bid that reaches the buy-now price is treated the same way, and a quick-bid button that would go over it bids exactly the buy-now price instead. If bidding goes past the buy-now price first, the button disappears and the lot carries on like any other.

![A lot with a buy-now price](/shots/market/buy-now.webp)

## Payment modes

| Mode | When money is taken | If the winner can't pay |
| --- | --- | --- |
| `ESCROW` (default) | When the bid is placed. Refunded the moment someone outbids you | Can't happen |
| `ON_WIN` | When bidding closes. Bidding only checks the balance | The lot goes to the next highest bid. The player who couldn't pay can't bid for `general.failed-payment-cooldown` |

Levels and items are always taken when the bid is placed, even under `ON_WIN`, because they can't be taken from offline players.

### Crash safety

Held bids and entry fees are written to storage when they're taken. If the server stops in the middle of an auction, they're paid back on the next start. Refunds and winnings for players who are offline are handed over when they next join.

## Currencies

![Switching the currency you pay with](/shots/market/currency.webp)

```yaml
default: money
currencies:
  money:
    type: VAULT
    value-per-unit: 1
    decimals: 2
  points:
    type: PLAYERPOINTS
    value-per-unit: 10
  levels:
    type: EXP_LEVELS
    value-per-unit: 250
  diamonds:
    type: ITEM
    material: DIAMOND
    item-name: ""
    value-per-unit: 1000
```

Prices and bids are written in value. Each currency says what one unit is worth, which is how a bid in points can be compared with a bid in diamonds. With the settings above, a 5,000 bid costs 5,000 coins, 500 points, 20 levels or 5 diamonds. Amounts are rounded up: a 5,001 bid paid in diamonds costs 6.

| Type | Needs | Works offline |
| --- | --- | --- |
| `VAULT` | Vault and an economy plugin | Yes |
| `PLAYERPOINTS` | PlayerPoints | Yes |
| `GLACIERHUB` | GlacierHub | Yes |
| `EXP_LEVELS` | Nothing | No |
| `ITEM` | Nothing. `item-name` limits it to items with that exact name | No |

Players pick what they pay with from the currency button in the menu or `/bm currency <id>`. An auction limits the choice with `bidding.currencies`, and a lot can override it.

## Delivery

The winner gets the lot's item and `rewards.items` in their inventory, and `rewards.commands` run from the console. Anything that doesn't fit goes to the [claim box](/docs/market/editor-and-history#claim-box). If the Claims module is off, it's kept and handed over the next time they join.

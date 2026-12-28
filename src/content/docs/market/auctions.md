---
title: Auctions and lots
description: Auction files, timing, players, entry fees, win limits and every lot option, including mystery lots.
product: market
section: Guides
order: 1
label: Auctions and lots
---

Each auction is its own file in `plugins/GlacierMarket/auctions/`. The file name is its ID: `auctions/weekend.yml` is `/bm join weekend`. Run as many as you like, even at the same time. A player can be in one at a time.

Create one with `/bmeditor create <id>`, or copy `example.yml`. Changes apply to the next session. A running session keeps the lots it drew.

## Timing

![The announcement when a market opens](/shots/market/announce.webp)

```yaml
lots-per-session:
  min: 3
  max: 5
timing:
  lobby: 60s
  preview: 5s
  bidding: 30s
  between-lots: 5s
  max-lot-length: 3m
  anti-snipe:
    window: 10s
    extend-to: 10s
```

| Option | Means |
| --- | --- |
| `lots-per-session` | How many lots each session draws. A number between `min` and `max` is picked each time |
| `lobby` | Time between opening and the first lot, for players to join |
| `preview` | How long each lot is shown before bidding opens. `0s` skips the preview |
| `bidding` | How long bidding lasts |
| `between-lots` | Pause between lots |
| `anti-snipe` | A bid in the last `window` puts the clock back to `extend-to` |
| `max-lot-length` | Anti-snipe can't stretch a lot past this |

## Players

```yaml
players:
  min: 1
  max: 0
  max-wins: 0
joining:
  entry-fee: 0
  allow-late-join: true
  teleport-on-join: true
  return-on-leave: true
  must-join-to-bid: true
  open-preview: true
  open-bidding: true
  announce-to-everyone: true
```

| Option | Means |
| --- | --- |
| `players.min` | The session is called off if fewer joined when the lobby ends |
| `players.max` | Join limit. `0` for none |
| `players.max-wins` | How many lots one player can win per session. `0` for no limit. Players at the limit can't bid until the next session |
| `entry-fee` | Value charged to join. It's held until the first lot, then kept. If the session is called off or stopped before then, or the player leaves during the lobby, it's refunded |
| `allow-late-join` | Let players join after the first lot. Late joiners pay the fee straight away |
| `teleport-on-join` | Send players to the auction's spawn point |
| `return-on-leave` | Send them back where they were when they leave or the auction ends. Players who log off are sent back on their next join |
| `must-join-to-bid` | `false` lets anyone online bid with `/bm` without joining |
| `open-preview`, `open-bidding` | Open the bidding menu for every participant when a lot is revealed and when bidding opens |
| `announce-to-everyone` | Announce each lot and sale to the whole server. `false` keeps them to participants. The opening and lobby reminders always go to everyone, with a clickable join line. Players can hide all of it with `/bm mute` |

## Lots

Every lot needs an `item`. Everything else is optional.

![A mystery lot in the editor](/shots/market/mystery.webp)

```yaml
lots:
  enchanted-sword:
    item:
      material: DIAMOND_SWORD
      name: "&#A0B4C8&lFrostbite"
      enchantments:
        sharpness: 5
    chance: 8
    max-per-session: 1
    starting-price: 7500
    reserve: 12000
  vip-rank:
    item:
      material: NAME_TAG
      name: "&#A0B4C8&lVIP Rank"
      glow: true
    chance: 4
    starting-price: 20000
    buy-now: 60000
    rewards:
      give-item: false
      commands:
        - "lp user {player} parent addtemp vip 30d"
```

| Option | Means |
| --- | --- |
| `item` | What's shown and, with `rewards.give-item`, handed to the winner. `material`, `amount`, `name`, `lore`, `enchantments` and `glow` are supported. Items added from the editor keep all their data |
| `chance` | Weight when drawing. 20 is twice as likely as 10. A lot with `0` is never drawn |
| `max-per-session` | How often it can come up in one session |
| `starting-price` | Lowest first bid, in value |
| `buy-now` | Paying this ends the lot and the payer wins it. Ignored if it's below the starting price |
| `reserve` | Hidden lowest price. If bidding doesn't reach it, nothing sells and every bid is refunded. Ignored at or below the starting price |
| `mystery` | `true` shows a cover item until the lot sells |
| `cooldown-sessions` | After the lot comes up, it sits out this many sessions of this auction |
| `currencies` | Overrides the auction's `bidding.currencies` for this lot |
| `steps` | Overrides the auction's bid steps for this lot |
| `rewards.give-item` | `false` shows the item but only hands out the extras |
| `rewards.items` | Extra items for the winner |
| `rewards.commands` | Console commands run for the winner. `{player}`, `{uuid}`, `{price}` and `{auction}` are filled in |

### How lots are drawn

Lots are drawn one at a time, by weight, and a lot stops being drawn once it reaches its `max-per-session`. If every lot reaches its limit before the session is full, the session just has fewer lots. The editor shows each lot's chance as a percentage.

A lot with `cooldown-sessions: 2` that comes up tonight can't come up in the next two sessions of the same auction. Only sessions that got past the lobby count, so a called-off auction doesn't use up a cooldown. If every lot is cooling down at once, cooldowns are ignored for that session so the auction can still run.

### Mystery lots

A mystery lot shows the cover from `mystery-lots.cover` in `modules/auctions.yml`, with the name and lore from `lang/en/auctions.yml` under `mystery`. The menu, the display stand, chat messages and placeholders all show the cover. The sale message names the real item. If nobody buys it, it stays a mystery and can come up again later.

Pair `mystery: true` with `give-item: false` and `rewards.items` to sell a crate whose contents differ from its cover.

### Buy-now and reserve prices

A lot can have both. Players see "Reserve met" or "not met yet" in the menu, but not the amount, and everyone in the auction gets a message when it's reached. If you set a reserve higher than the buy-now price, it's lowered to the buy-now price. Otherwise someone could pay buy-now and still not get the lot.

A bid that reaches the buy-now price ends the lot, including a bid placed by auto-bid. If bidding goes past the buy-now price first, the button disappears and the lot carries on as usual.

## Ending a session

A completed session ends with a summary of how many lots sold, the total and the biggest spender.

![A sale in chat, then the next lot](/shots/market/sold.webp)

`/bm stop <auction>` ends one early and refunds held bids. `/bm skip <auction>` moves it to its next step: ends the lobby, opens bidding or closes the current lot.

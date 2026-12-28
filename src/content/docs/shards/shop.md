---
title: Shop pages
description: Lay out shop pages, sell items and commands, buy items back, and set limits, permissions and confirms.
product: shards
section: Guides
order: 2
label: Shop pages
---

Every file in `plugins/GlacierShards/shops/` is one page. The file name is its ID: `shops/tools.yml` opens with `/shardshop tools`. `/shardshop` on its own opens `default-shop` from `modules/shop.yml`, which is `main`.

`main.yml`, `tools.yml` and `perks.yml` are created on first start. Run `/glaciershards reload shop` after editing them.

## Drawing a page

```yaml
title: "&#A0B4C8&l✦ Shard Shop"
layout:
  - "#########"
  - "#.a.b.c.#"
  - "#...s...#"
  - "#.t.w.p.#"
  - "####x####"
```

Each row is 9 symbols, and a page has 1 to 6 rows. `#` is a border pane, `.` is a filler pane, and any other letter or digit places the item with that key. Keys are case-insensitive.

To use other panes on one page, add `filler:` and `border:` with a material at the top of its file. Otherwise the panes from `modules/shop.yml` are used.

If the layout uses a key that has no item, or a row isn't 9 symbols, the console says which file and which row on reload. It also warns about items that can't work as written: a bought item that gives nothing, a limit on an item that isn't `BUY` or `SELL`, and a `limit.every` that isn't a duration.

## Items

```yaml
items:
  c:
    icon:
      material: EXPERIENCE_BOTTLE
      amount: 16
      name: "&#E2E8F0&lBottles o' Enchanting &#647F9C×16"
    price: 60
    give-icon: true
    limit:
      amount: 5
      every: 1d
```

| Option | Means |
| --- | --- |
| `icon` | What the slot shows: `material`, `amount`, `name`, `lore`, `enchantments`, `glow`. `{price}`, `{balance}`, `{player}`, `{used}` and `{max}` work in its name and lore |
| `action` | What a click does. See below |
| `price` | Shards it costs, or pays out for `SELL` |
| `take` | Items a `SELL` item takes from the player, written like `icon` |
| `give` | A list of items handed over, written like `icon` |
| `give-icon` | `true` hands over the icon itself |
| `commands` | Console commands. `{player}`, `{uuid}`, `{price}` and `{item}` (the item's key) are filled in |
| `player-commands` | Commands run as the buyer, with the same placeholders |
| `permission` | Needed to buy or click it |
| `limit` | `amount` buys (or sales) allowed, `every` a duration such as `1d`. Leave `every` out or use `never` for a lifetime limit |
| `confirm` | `true` always asks for a second click |
| `message` | Replaces the usual "Bought" line. `{item}`, `{price}` and `{player}` work |
| `shop` | The page an `OPEN` item goes to |

### Actions

| Action | Does |
| --- | --- |
| `BUY` | The default. Charges `price` and hands over `give`, runs `commands`, or both |
| `SELL` | Takes the items under `take:` and pays `price` for each batch |
| `OPEN` | Opens the page named in `shop` |
| `CLOSE` | Closes the menu |
| `BALANCE` | Shows only. Useful with `{balance}` in the lore |
| `COMMAND` | Runs its commands for free |
| `NONE` | Does nothing when clicked |

## What the buyer sees

With `price-lore: true`, every item gets the price, the purchase limit and when it resets, and either "Click » Buy" or how many more shards the player needs. The lore is worked out for each player when the page opens.

![An Elytra limited to one per player](/shots/shards/shop.webp)

Items at or above `confirm-above` (5,000) open a confirm menu that shows the balance left after buying. An item can ask on its own with `confirm: true`.

## Before anything is charged

The permission, the limit, the balance and the inventory space are all checked first. What happens when items don't fit is set by `when-full`:

| Value | Then |
| --- | --- |
| `REFUSE` | The purchase stops and nothing is charged |
| `DROP` | The rest drops at the buyer's feet |

If handing the item over fails anyway, the shards are refunded and the console says why. The refund shows in the player's history.

## Selling to the shop

![Selling wheat for shards](/shots/shards/sell.webp)

```yaml
  s:
    icon:
      material: WHEAT
      amount: 32
      name: "&#E2E8F0&lSell Wheat &#647F9C×32"
    action: SELL
    price: 8
    take:
      - material: WHEAT
        amount: 32
    limit:
      amount: 50
      every: 1d
```

A click sells one batch. Shift-click sells as many batches as the player carries. Leftovers stay in the inventory. A `SELL` item's limit counts batches, so a farm can't flood the economy.

## Linking pages

```yaml
  t:
    icon:
      material: DIAMOND_PICKAXE
      name: "&#A0B4C8&lTools"
    action: OPEN
    shop: "tools"
```

Give the linked page an `OPEN` item back to `main`. A button pointing at a page that doesn't exist tells the player so instead of doing nothing.

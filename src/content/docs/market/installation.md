---
title: Installation
description: Install GlacierMarket 1.0.0, pick a currency and run your first auction.
product: market
section: Start
order: 2
---

## Install

1. Stop the server.
2. Download `GlacierMarket-1.0.0.jar` from [BuiltByBit](https://builtbybit.com/resources/glaciermarket-dark-market.142226/) and put it in `plugins/`. Install Vault and an economy plugin too, unless you'll pay with PlayerPoints, GlacierHub points, levels or items.
3. Start the server once to generate the configs.
4. Edit the files in `plugins/GlacierMarket/`.
5. Run `/glaciermarket reload all`.

## Your first auction

The bundled `auctions/example.yml` is a working auction called Midnight Market. To try it:

1. Check `currencies.yml`. `default` should point at a currency you have. Vault (`money`) is used out of the box.
2. Stand where players should wait and run `/bmvenue set spawn example`.
3. Optional: place the display stand and NPCs the same way, with `display`, `entrance`, `exit` and `auctioneer`.
4. Open `/bmeditor example` and click items in your inventory to add your own lots.
5. Run `/bm start example`, then `/bm join`.

When it works, set `enabled: true` on the bundled `nightly` schedule in `modules/scheduler.yml`, or add your own with `/bmschedule add nightly example 0 20 * * *`.

> [!NOTE]
> The bundled schedule starts off, so the example auction doesn't open before you've placed its spawn point.

## First things to set

### Permissions

Players get `glaciermarket.members`, which covers joining, bidding, the claim box, history and schedules. Admins get `glaciermarket.admin` (op by default), which includes it. The full list is on the [commands page](/docs/market/commands#all-permissions).

For a VIP-only auction, set `join-permission` in its file. Players then need that node on top of the usual join permission.

### Payment mode

`ESCROW` is the default and the safe choice. Switch an auction to `ON_WIN` only if you want winners charged at the end, and read [bidding and payments](/docs/market/bidding#payment-modes) first.

### Discord

The `discord` module starts off. Set `GLACIERMARKET_DISCORD_WEBHOOK` in the server's environment, or paste the URL into `modules/discord.yml`, then turn the module on in `/glaciermarket modules`.

## Storage and networks

SQLite works with no setup. Held bids, claims, history and schedule runs are all saved there. To share history and claims across servers, point every server at the same MySQL or MongoDB database. See [shared storage](/docs/network/storage).

## Checking it worked

![The status command with Discord switched off](/shots/market/status.webp)

```text
/glaciermarket status
/bm list
/bmschedule next
```

## When something's wrong

| What you see | Check |
| --- | --- |
| "No currency in currencies.yml is ready" in the console | Vault needs an economy plugin, PlayerPoints and GlacierHub need to be installed for their types. Levels and items always work |
| `/bm start` says the auction has no lots | Add lots with `/bmeditor <auction>` or under `lots:` in its file |
| Players aren't teleported when they join | Set the spawn with `/bmvenue set spawn <auction>`, and keep `joining.teleport-on-join` on |
| NPCs don't appear | They spawn while their chunk is loaded. Run `/bmvenue respawn` after moving them |
| The session is called off right away | Fewer players than `players.min` joined during the lobby |
| A schedule never fires | It needs `enabled: true`, and the time uses `time-zone` from `settings.yml` |
| Winners say they didn't get items | Their inventory was full. Items wait in `/claims` |

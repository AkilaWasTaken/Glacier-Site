---
title: Commands and permissions
description: All 7 GlacierShards commands, their subcommands and aliases, and every permission node.
product: shards
section: Reference
order: 2
label: Commands
---

Each command has a `glacier` name and keeps short names as aliases. If another plugin takes an alias, use the `glacier` name or the `glaciershards:` prefix. Tab completion covers subcommands, player names, zone IDs and shop pages.

When a module is off, its commands still exist and reply that the module is disabled.

## Wallet

`/glacierwallet` has the aliases `shards`, `shard` and `wallet`. With no subcommand it opens the shard menu.

| Command | Does | Permission |
| --- | --- | --- |
| `/shards [menu]` | Open the shard menu | `glaciershards.members.wallet.balance` |
| `/shards balance [player]` | Your balance in chat, or someone else's | `glaciershards.members.wallet.balance`, others need `glaciershards.manage.wallet.others` |
| `/shards pay <player> <amount>` | Send shards. `2.5k` and `1m` work | `glaciershards.members.wallet.pay` |
| `/shards withdraw <amount>` | Turn shards into a note | `glaciershards.members.wallet.notes` |
| `/shards give <player\|*> <amount>` | Give shards, or give every online player shards | `glaciershards.manage.wallet.edit` |
| `/shards take <player> <amount>` | Take shards | `glaciershards.manage.wallet.edit` |
| `/shards set <player> <amount>` | Set a balance | `glaciershards.manage.wallet.edit` |
| `/shards manage <player>` | A staff menu for one player | `glaciershards.manage.wallet.edit` |
| `/shards top [page\|chat]`, `/shards shop [page]` | Shortcuts to the leaderboard and the shop | The leaderboard and shop permissions |

Some subcommands have a second name: `menu` is also `gui`, `balance` is `bal` or `see`, `pay` is `send`, `withdraw` is `note`, `give` is `add`, `take` is `remove`, `manage` is `admin`, `top` is `leaderboard` or `baltop`, and `shop` is `store`.

## Zones

`/glacierzone` has the aliases `shardzone`, `shardzones` and `afkzone`. With no subcommand it shows your status.

| Command | Does | Permission |
| --- | --- | --- |
| `/shardzone [status]` | Your zone, next payout, today's earnings and multipliers | `glaciershards.members.zones.status` |
| `/shardzone browse` | The zone list for players | `glaciershards.members.zones.status` |
| `/shardzone menu [zone]` | The staff zone list, or one zone's editor | `glaciershards.manage.zones.edit` |
| `/shardzone wand`, `pos1`, `pos2` | Select two corners | `glaciershards.manage.zones.edit` |
| `/shardzone create <zone> [amount] [interval]` | A box zone from your selection | `glaciershards.manage.zones.edit` |
| `/shardzone region <zone> <region> [amount] [interval]` | A zone on a WorldGuard region | `glaciershards.manage.zones.edit` |
| `/shardzone resize <zone>` | Move a box zone to your selection | `glaciershards.manage.zones.edit` |
| `/shardzone set <zone> <setting> <value>` | Change `amount`, `interval`, `priority`, `permission`, `name` or `icon` | `glaciershards.manage.zones.edit` |
| `/shardzone toggle <zone>` | Pause or resume a zone | `glaciershards.manage.zones.edit` |
| `/shardzone delete <zone>` | Delete a zone | `glaciershards.manage.zones.edit` |
| `/shardzone info <zone>` | Everything about a zone | `glaciershards.manage.zones.edit` |
| `/shardzone tp <zone>` | Teleport to a zone | `glaciershards.manage.zones.edit` |
| `/shardzone show <zone>` | Outline a zone with particles | `glaciershards.manage.zones.edit` |
| `/shardzone boost <multiplier\|stop> [duration]` | Start or stop a server-wide boost (1 hour if no duration is given) | `glaciershards.manage.zones.boost` |

Second names: `status` is also `me`, `browse` is `zones`, `menu` is `list` or `edit`, `region` is `link`, `resize` is `redefine`, `delete` is `remove`, `tp` is `teleport` and `show` is `outline`.

## Everything else

| Command | Aliases | Permission |
| --- | --- | --- |
| `/glaciershards [help\|modules\|status\|reload]` | | `glaciershards.members.core.use`, management needs `glaciershards.manage.core.*` |
| `/glaciershop [page]` | `shardshop`, `sshop` | `glaciershards.members.shop.use` |
| `/glacierleaderboard [page\|chat]` | `shardtop`, `shardstop`, `shardsleaderboard` | `glaciershards.members.leaderboard.use` |
| `/glacierledger [player]` | `shardhistory`, `shardlog`, `shardledger` | `glaciershards.members.history.use`, others need `glaciershards.manage.history.others` |
| `/glacierrewards` | `sharddaily`, `shardrewards`, `shardsdaily` | `glaciershards.members.rewards.use` |
| `/glacierholo [list\|create\|move\|teleport\|delete]` | `shardholo`, `shardholos`, `shardholograms` | `glaciershards.manage.holograms.edit`. See [holograms](/docs/shards/holograms) |

`/glaciershards` on its own opens the help page. `/glaciershards help [module] [page]` lists the commands you can use, optionally for one module. `/glaciershards modules` opens the module menu: left-click turns a module on or off, right-click prints its details in chat. `/glaciershards modules <enable|disable|toggle> <module|all>` does the same from chat. `/glaciershards status [module]` shows each module's state and version, and why a module failed to start. `/glaciershards reload <module>` rebuilds one module from its files. `/glaciershards reload all` does every running module and also re-reads `settings.yml` and `lang/<locale>/global.yml`. `general.cooldown` in `modules/core.yml` sets the wait between reloads.

## All permissions

Everyone gets `glaciershards.members`. `glaciershards.admin` (op by default) includes it and every management node.

| Permission | Default | Allows |
| --- | --- | --- |
| `glaciershards.members.core.use` | everyone | `/glaciershards` |
| `glaciershards.members.core.help` | everyone | `/glaciershards help` |
| `glaciershards.members.wallet.balance` | everyone | Your own balance and the shard menu |
| `glaciershards.members.wallet.pay` | everyone | `/shards pay` |
| `glaciershards.members.wallet.notes` | everyone | Writing and redeeming shard notes |
| `glaciershards.members.zones.earn` | everyone | Earning in zones |
| `glaciershards.members.zones.status` | everyone | `/shardzone status` and `browse` |
| `glaciershards.members.shop.use` | everyone | The shop |
| `glaciershards.members.leaderboard.use` | everyone | The leaderboard |
| `glaciershards.members.history.use` | everyone | Your own history |
| `glaciershards.members.rewards.use` | everyone | The daily reward |
| `glaciershards.manage.core.modules` | op | Turning modules on and off |
| `glaciershards.manage.core.status` | op | Module status and errors |
| `glaciershards.manage.core.reload` | op | Reloads |
| `glaciershards.manage.core.enableall` | op | Enable All in the module menu |
| `glaciershards.manage.core.disableall` | op | Disable All in the module menu |
| `glaciershards.manage.wallet.others` | op | Other players' balances |
| `glaciershards.manage.wallet.edit` | op | `give`, `take`, `set` and `manage` |
| `glaciershards.manage.zones.edit` | op | Making and editing zones |
| `glaciershards.manage.zones.boost` | op | Boosts |
| `glaciershards.manage.history.others` | op | Other players' history |
| `glaciershards.manage.holograms.edit` | op | Placing, moving and removing holograms |
| `glaciershards.multiplier.vip` | nobody | The `vip` multiplier |
| `glaciershards.multiplier.mvp` | nobody | The `mvp` multiplier |

Every node can be renamed under `permissions:` in the module's config. Add more multipliers in `modules/zones.yml`, each with its own permission. A zone can also ask for its own node with `permission`, for VIP-only zones.

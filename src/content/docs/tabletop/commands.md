---
title: Commands and permissions
description: All 15 GlacierTabletop commands, their aliases and every permission.
product: tabletop
section: Reference
order: 1
label: Commands
---

## Every game

Each game has its own command with the same subcommands. `/chess` stands for all of them here.

| Command | Does |
| --- | --- |
| `/chess` | Open the game's page |
| `/chess invite <player> [stake]` | Challenge someone. `250`, `1.5k` and `free` all work |
| `/chess accept [player]` | Accept the last challenge, or one player's |
| `/chess deny [player]` | Turn it down |
| `/chess start [stake]` | Open a table. In Poker and Pig Dice, start your table once two players sit |
| `/chess leave` | Close your table, give up your seat or leave the match |
| `/chess rules` | The rules in chat |

| Command | Aliases |
| --- | --- |
| `/tictactoe` | `ttt`, `noughts` |
| `/fourinarow` | `fourrow`, `fourinrow` |
| `/reversi` | `othellogame`, `flips` |
| `/checkers` | `draughts` |
| `/chess` | `tabletopchess` |
| `/battleship` | `battleships`, `sinkships` |
| `/rps` | `rockpaperscissors`, `roshambo` |
| `/memory` | `pairs` |
| `/poker` | `holdem` |
| `/mancala` | `kalah` |
| `/dotsandboxes` | `dots` |
| `/pig` | `pigdice` |

## Everything else

| Command | Aliases | Does | Permission |
| --- | --- | --- | --- |
| `/tabletop [game]` | `games`, `tables` | The games screen, or one game's page | `glaciertabletop.members.tables.use` |
| `/tabletop place <game>` | | Turn the block you look at into a table | `glaciertabletop.manage.tables.edit` |
| `/tabletop remove` | | Turn it back | `glaciertabletop.manage.tables.edit` |
| `/tabletop end <player>` | | End a player's match and return the stakes | `glaciertabletop.manage.tables.end` |
| `/tabletopstats [player] [game]` | `gamestats`, `tabletoptop` | Your record, or someone else's | `glaciertabletop.members.stats.use` |
| `/glaciertabletop [help\|modules\|status\|reload]` | `tabletopadmin` | Help, the module menu, status and reloads | `glaciertabletop.members.core.use`, management needs `glaciertabletop.manage.core.*` |

`/glaciertabletop reload <module>` rebuilds one module from its files, and `reload all` does every running module.

## All permissions

Everyone gets `glaciertabletop.members`. `glaciertabletop.admin` (op by default) includes it and every management node.

| Permission | Default | Allows |
| --- | --- | --- |
| `glaciertabletop.members.core.use` | everyone | Use of /glaciertabletop |
| `glaciertabletop.members.core.help` | everyone | Viewing the command list with /glaciertabletop help |
| `glaciertabletop.members.tables.use` | everyone | Opening the games menu, lobbies and invites |
| `glaciertabletop.members.tables.spectate` | everyone | Watching matches other players are in |
| `glaciertabletop.members.stats.use` | everyone | Viewing records and the best players |
| `glaciertabletop.play.<game>` | everyone | Playing one game, such as `glaciertabletop.play.chess` |
| `glaciertabletop.manage.core.modules` | op | Turning modules on and off |
| `glaciertabletop.manage.core.status` | op | Viewing module status and errors |
| `glaciertabletop.manage.core.reload` | op | Reloading settings, language files and modules |
| `glaciertabletop.manage.core.enableall` | op | Turning every module on at once |
| `glaciertabletop.manage.core.disableall` | op | Turning every optional module off at once |
| `glaciertabletop.manage.tables.edit` | op | Placing and removing tables in the world |
| `glaciertabletop.manage.tables.end` | op | Ending any running match and refunding its stakes |

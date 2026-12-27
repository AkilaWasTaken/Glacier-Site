---
title: Commands and permissions
description: Both Interlude commands, their subcommands and every permission.
product: interlude
section: Reference
order: 1
label: Commands
---

## Commands

| Command | Does | Permission |
| --- | --- | --- |
| `/menu [name]` | Opens the server menu, or the one you name. Also `/servermenu` | `interlude.members.menu` |
| `/interlude help` | Lists the commands | Any `interlude.manage` permission |
| `/interlude open <menu> [player]` | Opens a menu for you or someone else | `interlude.manage.open` |
| `/interlude list` | Every loaded menu, with how many buttons and fields it has | `interlude.manage.list` |
| `/interlude reload` | Reads the files again and names anything that's wrong in them | `interlude.manage.reload` |

Change the name of `/menu`, its aliases and the menu it opens under `command` in `settings.yml`. A new name needs a restart.

`/interlude open` still checks the menu's own `permission` for the player it opens for.

## Permissions

| Permission | Default | Allows |
| --- | --- | --- |
| `interlude.members.menu` | everyone | Opening menus with the command |
| `interlude.manage.open` | op | Opening a menu for another player |
| `interlude.manage.list` | op | Listing every menu |
| `interlude.manage.reload` | op | Reloading settings, language files and menus |
| `interlude.staff.messages` | op | Receiving what buttons send with `staff:` |
| `interlude.admin` | op | All of the above |

`interlude.members.menu` only covers the command. The pause button and the quick key work for everyone.

Menus and buttons can ask for any other permission you like, such as `myserver.vip`. See [buttons and actions](/docs/interlude/buttons).

---
title: Configuration
description: The files in plugins/Interlude, every setting and how to translate it.
product: interlude
section: Reference
order: 2
---

Every file is in `plugins/Interlude/` and explains its options in comments. Run `/interlude reload` after editing.

## Files

| File | Contents |
| --- | --- |
| `settings.yml` | Language, the pause button, the quick key, the command, the join menu and the Discord webhook |
| `menus/<name>.yml` | One menu each. See [writing menus](/docs/interlude/menus) |
| `lang/<locale>/global.yml` | Every message |

## settings.yml

| Setting | Default | What it does | Needs a restart |
| --- | --- | --- | --- |
| `locale` | `en` | The folder in `lang/` to read messages from | No |
| `pause-button.enabled` | true | Puts your button on the pause screen | Yes |
| `pause-button.menu` | `home` | The menu it opens | Yes |
| `pause-button.text` | Server Menu | What the button says | Yes |
| `quick-key.enabled` | true | Opens a menu with the Quick Actions key | Yes |
| `quick-key.menu` | `home` | The menu it opens | Yes |
| `command.name` | `menu` | The command, without a slash | Yes |
| `command.aliases` | `servermenu` | Other names for it | Yes |
| `command.menu` | `home` | The menu it opens without a name | No |
| `join.when` | `first` | `off`, `first`, `changed` or `always`. See [opening on join](/docs/interlude/menus#opening-on-join) | No |
| `join.menu` | `welcome` | The menu that opens | No |
| `discord.webhook` | Empty | Where `discord:` actions go | No |

A setting you leave out keeps its default. If `settings.yml` or a language file can't be read, nothing changes and the console says why.

## Translating

Copy `lang/en/` to a new folder, such as `lang/de/`, translate it and set `locale: de` in `settings.yml`. Anything you leave out stays English. The menus are yours, so translate those in `menus/`.

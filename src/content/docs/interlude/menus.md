---
title: Writing menus
description: The menu file, its layout, text formatting, the player list and menus that open on join.
product: interlude
section: Guides
order: 1
label: Menus
---

Every file in `plugins/Interlude/menus/` is a menu, and its file name is the menu's name: `menus/travel.yml` opens with `/menu travel`. Use lowercase letters, numbers, `-` and `_`.

```yaml
title: "&#A0B4C8&l✦ Travel"
columns: 2

body:
  - "Where to?"
  - item: compass
    text: "Warps are free"

buttons:
  spawn:
    text: "Spawn"
    hover: "Back to the start"
    icon: item/ender_pearl
    actions:
      - "player: spawn"
  vip:
    text: "VIP island"
    permission: myserver.vip
    cooldown: 30
    actions:
      - "console: warp vip {player}"
      - "message: Have fun, {player}!"

exit:
  text: "Back"
  actions:
    - "menu: home"
```

Run `/interlude reload` after editing.

## Settings

| Setting | Default | What it does |
| --- | --- | --- |
| `title` | The file name | The heading |
| `body` | Empty | Lines of text, each with an item next to it if you like |
| `buttons` | Empty | The buttons, in order. See [buttons and actions](/docs/interlude/buttons) |
| `fields` | Empty | Turns the menu into a [form](/docs/interlude/forms) |
| `players` | Off | One button, repeated for everyone else online |
| `exit` | Close | The button at the bottom, which Esc also presses. It closes the menu unless it has actions |
| `columns` | 2 | Buttons per row, 1 to 10 |
| `button-width` | 150 | Width of every button, up to 1024 |
| `body-width` | 300 | Where long lines wrap, up to 1024 |
| `sound` | None | Played when the menu opens, such as `item.book.page_turn` |
| `escape` | true | `false` means Esc does nothing and only a button closes the menu |
| `permission` | None | Only players with it can open the menu |

## Text

![A menu that's mostly text](/shots/interlude/rules.webp)

| Write | Get |
| --- | --- |
| `&#A0B4C8`, `&l` | A hex colour, bold |
| `<gradient:#A0B4C8:#E2E8F0>text</gradient>` | A fade between two colours |
| `{player}`, `{online}` | The player's name, how many are online |
| `%placeholder%` | Any PlaceholderAPI placeholder |
| `<head:{player}>` | The player's face |
| `<key:key.quickActions>` | The key this player uses for Quick Actions |
| `<sprite:items:item/book>` | A texture from the game |

Tags that click or run something are left as plain text, because a placeholder can hold text a player wrote.

## A button for every player

`players` works like a button, with `{target}` for the player on it. It has to have actions. `menus/players.yml` is a working example.

![One button for each player online](/shots/interlude/whos-online.webp)

```yaml
players:
  text: "{target}"
  icon: head
  actions:
    - "player: tpa {target}"
```

Players your vanish plugin hides from the viewer aren't listed. The list has no pages, so it gets long with hundreds of players online.

## Opening on join

![The welcome menu on a first visit](/shots/interlude/welcome.webp)

`join` in `settings.yml` picks the menu and when it opens:

| `when` | Opens |
| --- | --- |
| `off` | Never |
| `first` | On a player's first visit to the server. This is the default |
| `changed` | Once per player, and again after you edit the menu. Good for news |
| `always` | On every join |

It opens two seconds after the join, once the world has loaded.

## Mistakes

`/interlude reload` names the file and what's wrong with it. A menu with a mistake keeps its last good version, and the other menus reload as usual.

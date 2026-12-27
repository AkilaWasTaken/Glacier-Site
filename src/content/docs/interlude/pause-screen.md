---
title: The pause screen
description: How the pause button and the quick key work, what they leave out and what needs a restart.
product: interlude
section: Guides
order: 4
label: Pause screen
---

The game learns about the pause button and the quick key when the server starts, and every player gets the same copy of the menu they open. `/menu` and every submenu are drawn fresh for the player who opens them.

## What's different there

| In the menu | On the pause screen |
| --- | --- |
| Lines with placeholders, such as `{player}` | Left out |
| Buttons with a `permission` | Left out |
| Buttons with `permission` and `locked` | Look open. The click is still checked |
| The `players` list | Left out |
| An edit | Shows after a restart |

When the server starts, the console lists what a menu leaves out there.

To show any of these from the pause screen, put them in a submenu and add a button for it. Submenus come from the server, so they can show everything and only need `/interlude reload`.

An old copy can't do anything old: the server looks up every click in the menus it has now.

## Settings

```yaml
pause-button:
  enabled: true
  menu: home
  text: "&#A0B4C8&l✦ &#E2E8F0&lServer Menu"

quick-key:
  enabled: true
  menu: home
```

Both sections need a restart. Choose a menu without a `permission`, since the pause screen can't tell who's looking.

## What the game decides

- The yellow sign next to a menu's title is Minecraft's own and can't be removed.
- If a datapack or another plugin adds a pause button too, the game gathers them behind one "Custom Options" button.
- The Quick Actions key is G unless the player changed it.

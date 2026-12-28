---
title: Buttons and actions
description: Every button setting, the nine actions, and the checks a click goes through.
product: interlude
section: Guides
order: 2
label: Buttons
---

## Button settings

| Setting | What it does |
| --- | --- |
| `text`, `hover` | What it says, and what it says when you point at it |
| `icon` | An item or block texture, such as `item/book` or `block/ice`, or `head` for the player's face |
| `width` | Its own width, when it should differ from `button-width` |
| `permission` | Hides the button from everyone else |
| `locked` | Text to show everyone else instead of hiding the button |
| `confirm` | A question the player answers with yes or no first |
| `cooldown` | Seconds before the same player can use it again |
| `link` | A website. The game asks the player before opening it |
| `actions` | What happens, from top to bottom |

A button has either a `link` or `actions`, not both. Links have to be full addresses, such as `https://example.com`.

The `exit` section and the `players` section take the same settings.

## Actions

![Buttons that open a link](/shots/interlude/links.webp)

| Action | What it does |
| --- | --- |
| `player: <command>` | The player runs a command, with their own permissions |
| `console: <command>` | The console runs a command |
| `message: <text>` | The player gets a chat message |
| `broadcast: <text>` | Everyone gets a chat message |
| `staff: <text>` | Everyone with `interlude.staff.messages` gets it, and so does the console |
| `discord: <text>` | Goes to the webhook in `settings.yml`. It can't ping anyone |
| `sound: <name>` | The player hears a sound, such as `block.note_block.bell` |
| `server: <name>` | Sends the player to another server on your BungeeCord or Velocity proxy |
| `menu: <name>` | Opens another menu. Has to be the last action |

`{player}`, `{online}`, PlaceholderAPI placeholders and the answers of a [form](/docs/interlude/forms) work in all of them except `sound` and `menu`.

The menu closes after a click, unless the last action opens another one.

> [!NOTE]
> `player:` runs the way a typed command does, so combat tags and command blockers still apply.

## An example

```yaml
buttons:
  kit:
    text: "Daily kit"
    locked: "Daily kit (VIP)"
    permission: myserver.vip
    icon: item/chest_minecart
    confirm: "Take today's kit now?"
    cooldown: 60
    actions:
      - "console: kit daily {player}"
      - "sound: entity.experience_orb.pickup"
      - "message: &#94A3B8Enjoy!"
```

Players without `myserver.vip` see "Daily kit (VIP)" and can't use it. Everyone else is asked first, then gets the kit.

Cooldowns are kept in memory and start over when the server restarts. For a real daily limit, use the one in your kits plugin.

## What a click has to pass

The server checks every click again, whatever the player's game shows: the menu's permission, the button's permission, the form, the question and the cooldown. The actions only run after all of them.

![A button that needs a rank](/shots/interlude/locked-by-rank.webp)
![A button that asks first](/shots/interlude/asks-first.webp)

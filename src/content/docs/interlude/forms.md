---
title: Forms
description: Text boxes, choices, sliders and switches, and how to use the answers safely.
product: interlude
section: Guides
order: 3
---

Give a menu `fields` and it becomes a form. Each field's answer goes where its `{name}` is in an action. `menus/contact.yml` is a working example.

```yaml
title: "Report a bug"

fields:
  place:
    type: choice
    label: "Where"
    options:
      survival: "Survival"
      lobby: "The lobby"
  details:
    type: text
    label: "What happened"
    max-length: 200
    lines: 4

buttons:
  send:
    text: "Send"
    cooldown: 60
    actions:
      - "staff: {player} found a bug in {place}: {details}"
      - "discord: **{player}** | {place} | {details}"
      - "message: Thanks, we'll take a look."
```

## Field types

![A choice, a slider, a text box and a tick box](/shots/interlude/contact-staff.webp)

| Type | Settings | What goes into the action |
| --- | --- | --- |
| `text` | `max-length` (100), `lines` (1), `required` (true), `one-word` (false) | What the player wrote |
| `choice` | `options` | The name on the left of the option |
| `slider` | `min` (1), `max` (10), `step` (1) | The number |
| `toggle` | `checked` (true), `unchecked` (false) | The word you set for on or off |

The values in brackets are used when you leave a setting out. Every field can also have a `label` and an `initial` value.

`max-length` goes up to 2000 and `lines` up to 20. A field can't be called `player`, `online` or `target`.

## When something's missing

If a required box is empty, the form opens again with a note at the top and keeps what the player wrote. A button that doesn't use a field in its actions doesn't need it filled in.

## Answers in commands

Text goes into a command the way the player typed it, so put longer text at the end, such as `player: msg {target} {note}`.

![The same form as staff read it in chat](/shots/interlude/staff-chat.webp)

> [!WARNING]
> Set `one-word: true` on every text field that goes into a command as a name. It refuses spaces and `@`, so nobody can add arguments or select every player.

Answers are never read as placeholders or colour codes, and `discord:` messages can't ping anyone.

## Sending to Discord

1. In Discord, open the channel's settings, then **Integrations** and **Webhooks**.
2. Create a webhook and copy its URL.
3. Set it as `discord.webhook` in `settings.yml` and run `/interlude reload`.

Anyone with that link can post in the channel, so keep it private.

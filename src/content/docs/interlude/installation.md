---
title: Installation
description: Install Interlude 1.0.0, open the menu and make the examples your own.
product: interlude
section: Start
order: 2
---

## Install

1. Stop the server.
2. Download `Interlude-1.0.0.jar` from [BuiltByBit](https://builtbybit.com/resources/interlude-custom-own-screen.149757/) and put it in `plugins/`.
3. Start the server. The files are created in `plugins/Interlude/`.
4. Join and press Esc. The button is there. G and `/menu` open the same menu.

> [!IMPORTANT]
> Use a full start, not `/reload` or a plugin manager. The game only learns about the pause button while the server starts.

## Make it yours

The menus that come with it are examples, so go through these before you open the server:

1. Put your own website and Discord in `menus/links.yml`.
2. Write your rules in `menus/rules.yml`.
3. The Spawn button runs `/spawn`. If your server doesn't have that command, remove the button from `menus/home.yml`.
4. The notes in `menus/players.yml` are sent with `/msg`.
5. To get the contact form in Discord, put a webhook link in `settings.yml`.

Then run `/interlude reload`. The menu behind the pause button updates after a restart, everything else right away.

## When something's wrong

| What you see | Check |
| --- | --- |
| No button on the pause screen | `pause-button.enabled` in `settings.yml`, and the console from the last start |
| A "Custom Options" button instead | A datapack or another plugin adds a pause button too, so the game puts them all behind that one |
| A line or button is missing on the pause screen | It has a placeholder or a permission. [The pause screen](/docs/interlude/pause-screen) explains why |
| An edit doesn't show on the pause screen | Restart the server |
| An edit doesn't show anywhere | Run `/interlude reload`. It names the file and what's wrong with it |
| Nothing arrives in Discord | The console says so if Discord refused the message or couldn't be reached |

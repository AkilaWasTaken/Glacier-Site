---
title: Architecture
description: Package layout, the two copies of a menu, how clicks are checked and what runs where on Folia.
product: interlude
section: Develop
order: 2
---

Interlude is one Maven project that builds one JAR, with no shaded libraries.

## Packages

| Package | Holds |
| --- | --- |
| `Interlude`, `InterludeBootstrap` | The plugin, and the part that puts menus on the pause screen before it's enabled |
| `api` | The supported surface for other plugins |
| `runtime.bridge` | The API's implementation |
| `runtime.commands` | `/menu` and `/interlude` |
| `runtime.config` | Settings, language files and the plugin folder |
| `runtime.menu` | Reading menus, drawing them as dialogs, clicks and the Discord webhook |
| `runtime.text` | Colours, placeholders and form answers |

## Two copies of a menu

The pause screen and the quick key can only point at dialogs in the server's registry. The registry is filled before any plugin is enabled and sent to players while they log in, so `InterludeBootstrap` reads the files on its own and registers a copy that fits everyone. Every other menu is drawn for one player when it opens.

Both copies send the same click, and the server looks the button up in the menus it has now.

## Clicks

A click is a packet, and a modified game can send any of them. `MenuService.click` checks all of it again: the menu's permission, the button's permission, every answer against its field, the picked player, the question and the cooldown.

The question from `confirm` is a second dialog. The form's answers wait on the server meanwhile, so Yes only runs what that player was asked about.

Placeholders are filled in before answers, and answers in a single pass, so an answer is never read as a placeholder or a colour code.

## Folia

Clicks and openings run on the player's scheduler, console commands on the global one.

## Building

You need Java 21 and Maven 3:

```bash
mvn clean verify javadoc:javadoc
```

| Output | Path |
| --- | --- |
| Plugin JAR | `target/Interlude-1.0.0.jar` |
| API docs | `target/site/apidocs/index.html` |

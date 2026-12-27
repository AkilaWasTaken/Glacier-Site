---
title: Developer API
description: Add Interlude as a dependency, open menus and react to clicks.
product: interlude
section: Develop
order: 1
label: API
---

The API is part of the plugin JAR. Only `dev.glacierlabs.interlude.api` and its subpackages are supported for external use.

## Add the dependency

```xml
<dependency>
    <groupId>dev.glacierlabs</groupId>
    <artifactId>Interlude</artifactId>
    <version>1.0.0</version>
    <scope>provided</scope>
</dependency>
```

Run `mvn install` in the Interlude project first, so Maven can find it. Never shade it into your plugin.

In `plugin.yml`, add `softdepend: [Interlude]`. In `paper-plugin.yml`:

```yaml
dependencies:
  server:
    Interlude:
      load: BEFORE
      required: false
```

## Get the API

```java
InterludeProvider.getIfPresent()
        .ifPresent(interlude -> interlude.openMenu(player, "rules"));
```

`getIfPresent()` is empty while Interlude isn't running, and `get()` throws instead. Every method can be called from any thread, on Paper and on Folia.

| Method | Returns |
| --- | --- |
| `getMenus()` | The loaded menus, each with its permission, buttons and fields |
| `getMenu(String)` | One menu, or empty |
| `openMenu(Player, String)` | `false` if there's no such menu or the player has left. The menu opens on the player's next tick |
| `getPluginVersion()`, `getApiVersion()` | The installed version, and the version of the API |

## Events

| Event | When |
| --- | --- |
| `InterludeMenuOpenEvent` | Before the server opens a menu. Cancel it to keep the menu closed |
| `InterludeButtonClickEvent` | After a click passed every check, before its actions run. Has the form's answers. Cancel it to stop the actions |

Both run on the player's region thread on Folia and on the main thread on Paper.

A button without actions still calls `InterludeButtonClickEvent`, so your plugin can do the work:

```java
@EventHandler
public void onClick(InterludeButtonClickEvent event) {
    if (event.getMenuId().equals("home") && event.getButtonId().equals("crates")) {
        crates.open(event.getPlayer());
    }
}
```

Two things happen inside the player's game and call no event: the pause screen or the quick key opening its menu, and a `link`.

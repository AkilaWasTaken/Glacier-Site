---
title: Developer API
description: Add GlacierTabletop as a dependency, open games and read results.
product: tabletop
section: Develop
order: 1
label: API
---

The API is part of the plugin JAR. Only `dev.glacierlabs.glaciertabletop.api` and its subpackages are supported for external use.

## Add the dependency

```xml
<dependency>
    <groupId>dev.glacierlabs</groupId>
    <artifactId>GlacierTabletop</artifactId>
    <version>1.0.0</version>
    <scope>provided</scope>
</dependency>
```

Never shade it into your plugin. Add `softdepend: [GlacierTabletop]` and only load the class that uses the API after checking `isPluginEnabled("GlacierTabletop")`.

## Get the API

```java
GlacierTabletopProvider.getIfPresent()
        .flatMap(GlacierTabletopApi::getTabletopApi)
        .ifPresent(tabletop -> tabletop.openGame(player, ModuleIds.CHESS));
```

`getTabletopApi()` is empty while the `tables` module is off.

> [!IMPORTANT]
> Call every method on the primary server thread.

| Method | Returns |
| --- | --- |
| `getGames()` | The games that are on, with their seats |
| `getOpenTables()` | Tables waiting for players, oldest first |
| `getCurrentGame(UUID)` | The game a player is in. People watching don't count |
| `openMenu(Player)`, `openGame(Player, String)` | `false` if the player is in a match, was just in a fight or may not play it |
| `getStats(UUID, String)` | One player's record in one game |
| `getTopPlayers(String, int)` | The best players of one game, up to 100 |

## Events

| Event | When |
| --- | --- |
| `GlacierTabletopMatchStartEvent` | A match started. Has the game, the players and the stake |
| `GlacierTabletopMatchEndEvent` | A match ended, after its stakes were paid or returned. Has the winner, the reason, the pot and whether it was called off |
| `GlacierTabletopModuleEnabledEvent`, `GlacierTabletopModuleDisabledEvent` | A module was turned on or off |

None of them can be cancelled. On Folia the match events are called on the global region thread.

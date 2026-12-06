---
title: Developer API
description: Add GlacierShards as a dependency, use its 6 feature APIs and listen to its 8 events.
product: shards
section: Develop
order: 1
label: API
---

The API is part of the GlacierShards plugin JAR. Only `dev.glacierlabs.glaciershards.api` and its subpackages are supported for external use; everything else is internal and can change between releases.

## Add the dependency

```xml
<dependency>
    <groupId>dev.glacierlabs</groupId>
    <artifactId>GlacierShards</artifactId>
    <version>1.0.0</version>
    <scope>provided</scope>
</dependency>
```

Never shade GlacierShards into your plugin.

```yaml
softdepend: [GlacierShards]
```

For an optional integration, keep the imports in a class you only load after checking `isPluginEnabled("GlacierShards")`.

## Get the API

```java
GlacierShardsApi shards = GlacierShardsProvider.get();

shards.getWalletApi().ifPresent(wallet -> {
    wallet.deposit(player.getUniqueId(), 50, ChangeCause.PLUGIN, "Quest reward");
    getLogger().info(player.getName() + " has " + wallet.format(wallet.getBalance(player.getUniqueId())));
});

shards.getZonesApi().ifPresent(zones -> zones.startBoost(2.0, TimeUnit.HOURS.toMillis(1)));
```

Feature getters are empty while their module is disabled. If you keep a handle, check `isAvailable()` before using it again. A disabled feature rejects calls with `FeatureUnavailableException`.

> [!IMPORTANT]
> Call every method on the primary server thread. On Folia, use the thread that owns the player you pass in.

## Feature APIs

| Module | Getter | Methods |
| --- | --- | --- |
| `wallet` | `getWalletApi()` | `getBalance`, `has`, `getRoom`, `deposit`, `withdraw`, `setBalance`, `format`, `getCurrencyName`, `getTop` |
| `zones` | `getZonesApi()` | `getZones`, `getZone`, `getCurrentZone`, `getSecondsUntilPayout`, `getEarnedToday`, `getDailyLimit`, `getPayoutFor`, `getPlayersInside`, `getBoostMultiplier`, `getBoostEndMillis`, `startBoost`, `stopBoost` |
| `shop` | `getShopApi()` | `getShopIds()`, `open(Player, String)` |
| `leaderboard` | `getLeaderboardApi()` | `getEntries()`, `getRank(UUID)`, `getLastRefreshMillis()`, `refresh()` |
| `history` | `getHistoryApi()` | `getRecent(UUID, int)`, `getTotalEarned(UUID)`, `getTotalSpent(UUID)` |
| `rewards` | `getRewardsApi()` | `getStreak(UUID)`, `canClaim(UUID)`, `getCalendarLength()` |

`deposit`, `withdraw` and `setBalance` take a `ChangeCause` and a short detail that shows in the player's history. Use `PLUGIN` for your own changes. They return `false` when the player can't afford it, the change would pass the maximum balance, or a listener cancelled it. Check `getRoom` first to tell a full wallet apart from a cancelled change.

`ChangeCause` is `ZONE`, `PAY_SENT`, `PAY_RECEIVED`, `SHOP`, `REFUND`, `SELL`, `NOTE`, `REWARD`, `ADMIN` or `PLUGIN`.

### Zones

`getZones` and `getCurrentZone` return an immutable `ZoneSnapshot`:

| Getter | Value |
| --- | --- |
| `getId()`, `getDisplayName()` | Its ID and colored name |
| `getWorldName()` | The world it's in |
| `getRegionId()`, `isRegionZone()` | The WorldGuard region, empty for a box |
| `getAmount()`, `getIntervalSeconds()` | Its payout before multipliers |
| `getPriority()`, `isEnabled()` | Where it wins overlaps, and whether it pays |

`getPayoutFor` returns what a zone would pay that player right now, with their rank and the boost.

## Events

All events are synchronous.

| Event | Fired when | Getters |
| --- | --- | --- |
| `ShardsBalanceChangeEvent` | Before any balance changes. Cancellable | `getPlayerId()`, `getOldBalance()`, `getNewBalance()`, `getChange()`, `getCause()`, `getDetail()` |
| `ShardsTransactionEvent` | After a balance changed | The same, plus `getPlayerName()` |
| `ShardsZoneEnterEvent` | A player starts earning in a zone | `getPlayer()`, `getZone()` |
| `ShardsZoneLeaveEvent` | A player stops earning in a zone | `getPlayer()`, `getZone()`, `getSecondsInside()` |
| `ShardsZoneRewardEvent` | Before a payout, not a milestone bonus. Cancellable, and the amount can be changed within the daily limit and maximum balance | `getPlayer()`, `getZone()`, `getAmount()`, `setAmount()`, `getMultiplier()` |
| `ShardsPurchaseEvent` | Before a shop purchase. Cancellable | `getPlayer()`, `getShopId()`, `getItemId()`, `getItemName()`, `getPrice()` |
| `GlacierShardsModuleEnabledEvent` | A module is turned on at runtime | `getModule()` |
| `GlacierShardsModuleDisabledEvent` | A module is turned off at runtime | `getModule()` |

```java
@EventHandler
public void onReward(ShardsZoneRewardEvent event) {
    if (event.getPlayer().getWorld().getName().equals("event_world")) {
        event.setAmount(event.getAmount() * 2);
    }
}
```

Module events aren't fired for modules loaded at startup or stopped at shutdown.

## Versioning

Read the versions with `getPluginVersion()` and `getApiVersion()`. API majors change when integrations need source changes, minors add backward-compatible methods, patches fix documentation or behaviour.

## Javadocs

```text
mvn clean javadoc:javadoc
```

Open `target/site/apidocs/index.html`. Only the supported API packages are included.

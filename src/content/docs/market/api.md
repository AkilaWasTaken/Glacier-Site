---
title: Developer API
description: Add GlacierMarket as a dependency, use its 4 feature APIs and listen to its 7 events.
product: market
section: Develop
order: 1
label: API
---

The API is part of the GlacierMarket plugin JAR. Only `dev.glacierlabs.glaciermarket.api` and its subpackages are supported for external use; everything else is internal and can change between releases.

## Add the dependency

```xml
<dependency>
    <groupId>dev.glacierlabs</groupId>
    <artifactId>GlacierMarket</artifactId>
    <version>1.0.0</version>
    <scope>provided</scope>
</dependency>
```

Never shade GlacierMarket into your plugin.

```yaml
softdepend: [GlacierMarket]
```

For an optional integration, keep the imports in a class you only load after checking `isPluginEnabled("GlacierMarket")`.

## Get the API

```java
GlacierMarketApi market = GlacierMarketProvider.get();

market.getAuctionsApi().ifPresent(auctions -> {
    auctions.start("example");
    auctions.getCurrentLot("example").ifPresent(lot ->
            getLogger().info(lot.getHighestBidderName() + " leads with " + lot.getHighestBid()));
});
```

Feature getters are empty while their module is disabled. If you keep a handle, check `isAvailable()` before using it again. A disabled feature rejects calls with `FeatureUnavailableException`.

> [!IMPORTANT]
> Call every method on the primary server thread. On Folia, use the thread that owns the player you pass in.

## Feature APIs

| Module | Getter | Methods |
| --- | --- | --- |
| `auctions` | `getAuctionsApi()` | `getAuctionIds`, `getRunningAuctions`, `getCurrentLot`, `getJoinedAuction`, `getParticipantCount`, `hasMutedAnnouncements`, `join`, `leave`, `openBidding`, `start`, `stop` |
| `claims` | `getClaimsApi()` | `getClaimCount(UUID)`, `addItem(UUID, ItemStack, String)` |
| `history` | `getHistoryApi()` | `getRecentSales(int)`, `getLastSale(String, String)`, `getWins(UUID)`, `getTotalSpent(UUID)` |
| `scheduler` | `getSchedulerApi()` | `getSchedules()`, `getNextSchedule()` |

`join` returns a `JoinResult`: `JOINED`, `ALREADY_JOINED`, `IN_ANOTHER_AUCTION`, `NOT_RUNNING`, `FULL`, `CLOSED`, `NO_PERMISSION` or `CANNOT_AFFORD`.

### The current lot

`getCurrentLot` returns an immutable `LotSnapshot`:

| Getter | Value |
| --- | --- |
| `getAuctionId()`, `getLotId()` | Where it's from |
| `getLotNumber()`, `getLotCount()` | Lot 2 of 5 |
| `getDisplayItem()` | The item shown. A mystery lot returns its cover until it sells |
| `getPhase()` | `PREVIEW`, `BIDDING` or `CLOSED` |
| `getStartingPrice()`, `getHighestBid()` | In value |
| `getHighestBidderId()`, `getHighestBidderName()` | `null` before the first bid |
| `getBidCount()`, `getEndsAtMillis()` | Bids so far and when the phase ends |
| `getBuyNowPrice()` | `0` when the lot has none |
| `isReserveMet()` | `false` only while a hidden reserve hasn't been reached |
| `isMystery()` | Whether the real item is hidden |

Prices are in value. A player paying with another currency pays the converted amount.

## Events

All events are synchronous.

| Event | Fired when | Getters |
| --- | --- | --- |
| `AuctionSessionStartEvent` | Before a session opens. Cancellable | `getAuctionId()`, `getLotCount()` |
| `AuctionLotStartEvent` | A lot is revealed | `getLot()` |
| `AuctionBidEvent` | Before a bid is accepted, auto-bids included. Cancellable | `getLot()`, `getBidder()`, `getAmount()`, `getCurrencyId()` |
| `AuctionLotEndEvent` | A lot sold or went unsold, after payment | `getLot()`, `isSold()`, `getBuyerId()`, `getBuyerName()`, `getPrice()`, `getCurrencyId()`, `getAmountPaid()` |
| `AuctionSessionEndEvent` | A session ended | `getAuctionId()`, `getReason()` |
| `GlacierMarketModuleEnabledEvent` | A module is turned on at runtime | `getModule()` |
| `GlacierMarketModuleDisabledEvent` | A module is turned off at runtime | `getModule()` |

`getReason()` is `COMPLETED`, `STOPPED`, `NOT_ENOUGH_PLAYERS` or `SHUTDOWN`. In `AuctionLotEndEvent`, a mystery lot that sold shows its real item. One that went unsold keeps its cover.

```java
@EventHandler
public void onBid(AuctionBidEvent event) {
    if (event.getAmount() > 1_000_000 && !event.getBidder().hasPermission("market.whale")) {
        event.setCancelled(true);
        event.getBidder().sendMessage("Bids over a million need the whale rank.");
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

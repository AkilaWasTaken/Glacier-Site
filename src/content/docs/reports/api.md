---
title: Developer API
description: Read GlacierReports cases from another proxy plugin and listen to every journal entry on the network.
product: reports
section: Develop
order: 1
label: API
---

The API is part of the GlacierReports JAR. Only `dev.glacierlabs.glacierreports.api` is supported for external use; everything else is internal and can change between releases. It works the same on Velocity, BungeeCord and WaterdogPE.

## Add the dependency

```xml
<dependency>
    <groupId>dev.glacierlabs</groupId>
    <artifactId>GlacierReports</artifactId>
    <version>1.0.0</version>
    <scope>provided</scope>
</dependency>
```

Never shade GlacierReports into your plugin. Load after it:

| Proxy | Descriptor |
| --- | --- |
| Velocity | `dependencies = {@Dependency(id = "glacierreports", optional = true)}` |
| BungeeCord | `softDepends: [GlacierReports]` in `bungee.yml` |
| WaterdogPE | `depends: [GlacierReports]` in your plugin descriptor |

## Get the API

```java
if (!GlacierReportsProvider.isAvailable()) return;
GlacierReportsApi reports = GlacierReportsProvider.get();
```

`get()` throws while GlacierReports isn't running, such as during a proxy shutdown.

## Reading cases

Every read goes through the GlacierReports worker thread and returns a `CompletableFuture`. Don't call `join()` or `get()` on a proxy event thread.

| Method | Returns |
| --- | --- |
| `version()` | The plugin version |
| `report(long number)` | One case, or empty |
| `activeReports(int limit)` | Open and claimed cases, highest priority first, at most 200 |
| `activeAgainst(UUID player)` | How many active cases name the player |

```java
reports.activeAgainst(player.getUniqueId()).thenAccept(open -> {
    if (open >= 3) logger.info(player.getUsername() + " has " + open + " open reports");
});
```

Calls made while GlacierReports is stopping complete exceptionally instead of waiting forever.

## Listening to the journal

`onReportEvent` is called for every new journal entry on the network. With MySQL, that includes entries written by other proxies.

```java
GlacierReportsApi.Subscription subscription = reports.onReportEvent(event -> {
    if (event.type().equals("RESOLVED")) {
        logger.info("#" + event.report().number() + " resolved by " + event.actor() + ": " + event.text());
    }
});

// When your plugin stops:
subscription.close();
```

The listener runs on the worker thread, so keep it short and hand slow work to your own executor. An exception in it is logged and doesn't stop other listeners.

## Types

`ReportInfo` is a case:

| Field | Value |
| --- | --- |
| `number` | The case number |
| `reporterId`, `reporterName` | Who sent it |
| `targetId`, `targetName` | Who it's about |
| `category` | The reason key, such as `CHEATING` |
| `status` | `OPEN`, `CLAIMED`, `RESOLVED`, `DISMISSED` or `EXPIRED` |
| `priority` | `NORMAL`, `ELEVATED`, `HIGH` or `URGENT` |
| `details` | What the reporter wrote |
| `created` | When it was sent |
| `proxy`, `server` | Where the reported player was |
| `assignee` | The moderator who claimed it, or null |

`ReportEventInfo` is a journal entry: its `type` (`SUBMITTED`, `CLAIMED`, `RELEASED`, `RESOLVED`, `DISMISSED`, `REOPENED`, `PRIORITY`, `NOTE`, `EVIDENCE`, `EXPIRED` or `CHAT`), the `report` as it is now, the `actor` (`System` for expiry and escalation), the `text` and the time `at`.

`NOTE` and `CHAT` entries are staff-only in game. If your plugin shows events to players, filter those two out.

---
title: Running them together
description: What changes when GlacierHub, GlacierStaff, GlacierMarket and GlacierShards are installed on the same server.
product: network
section: Start
order: 1
label: Running together
---

GlacierHub, GlacierStaff, GlacierMarket and GlacierShards don't depend on each other. Install any one alone and it's complete. Install them on the same server and they pick each other up, with nothing to configure.

## What connects

| In GlacierHub | Event | In GlacierStaff |
| --- | --- | --- |
| `/msg`, `/reply` | `GlacierHubPrivateMessageEvent` | Social Spy shows the message to staff who have it on |
| `/report` | `GlacierHubPlayerReportEvent` | The report enters the Reports queue, with priority, claim and replay links |

| In GlacierHub | In GlacierMarket |
| --- | --- |
| Points | A `GLACIERHUB` currency in `currencies.yml` lets players bid with hub Points. Held bids and refunds go through the Points API |

All four also share:

- the same menu style and Frosted Steel defaults
- the same `modules.yml`, `modules/<id>.yml` and `lang/<locale>/` layout
- the same `/glacier<name>` command style with short aliases
- the same API shape: a provider, optional feature getters and module events

## The `report` alias

Both plugins register `report` as an alias: GlacierHub for `/glacierreport`, GlacierStaff for `/glacierstaffreport`. Whichever plugin Bukkit gives the alias to, the report ends up in the GlacierStaff queue, directly or through the event bridge. The full command names always work.

## Using the APIs together

A plugin that depends on both can combine them. For example, hiding the hub sidebar while staff are on duty:

```java
@EventHandler
public void onDuty(StaffModeToggledEvent event) {
    GlacierHubProvider.getIfPresent()
        .flatMap(GlacierHubApi::getScoreboardApi)
        .ifPresent(board -> {
            if (event.isActive()) board.hide(event.getPlayer());
            else board.show(event.getPlayer());
        });
}
```

## GlacierReports on the proxy

GlacierReports runs on Velocity, BungeeCord or WaterdogPE rather than on the servers, and has no hooks into the others. It uses the same file layout, colors and command style.

Its `/report` and `/reports` overlap with GlacierStaff's reports module, and the proxy answers those commands before a backend server sees them. Use one or the other: GlacierReports for one queue across the whole network without installing anything on the backends, or GlacierStaff's module when reports should sit next to its replays, notes and punishments. If you keep both installed, turn off `reports` in GlacierStaff's `modules.yml`. See [GlacierReports](/docs/reports/introduction).

## On a network

Run GlacierHub on your lobby servers, GlacierStaff on every server where staff work, including the lobbies, GlacierMarket where players spend their money, and GlacierShards wherever players AFK. With a `GLACIERHUB` currency, run GlacierHub on the market server too. To carry shards between servers, give GlacierShards a shared database. To share moderation state between servers, give GlacierStaff a shared database and Redis. See [shared storage](/docs/network/storage) and [Redis](/docs/network/redis).

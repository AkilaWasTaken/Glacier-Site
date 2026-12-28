---
title: Installation
description: Install GlacierReports 1.0.0 on Velocity, BungeeCord or WaterdogPE, add chest menus and upgrade from the old 2.x plugin.
product: reports
section: Start
order: 2
---

## Requirements

| | |
| --- | --- |
| Proxy | Velocity 3.4+, BungeeCord or a fork such as Waterfall, WaterdogPE 2.0.4+ |
| Java | 21 |
| Optional | [PacketEvents](https://github.com/retrooper/packetevents/releases) 2.14+ for chest menus on Java proxies |
| Storage | SQLite, or MySQL / MariaDB to share one queue between proxies |

## Install

1. Stop the proxy.
2. Download `GlacierReports-1.0.0.jar` from [BuiltByBit](https://builtbybit.com/resources/glacierreports-moderation-reports.142475/) and put it in the proxy's `plugins/` folder.
3. For chest menus, put the PacketEvents build for the same proxy in `plugins/` too. Without it, menus show as clickable chat and everything still works.
4. Start the proxy. The files are written to `plugins/GlacierReports/`, or `plugins/glacierreports/` on Velocity.
5. Give your staff group `glacierreports.staff.manage`, and leads `glacierreports.staff.supervise`.

The console line on startup tells you what was picked up:

```
GlacierReports 1.0.0 is running on Velocity as proxy 'local' with SQLite storage.
```

If PacketEvents isn't there, the console says so and menus use chat.

## First report

![Checking a report before it goes out](/shots/reports/review.webp)

1. Join with two accounts, or ask a friend.
2. Run `/report`, click the other player, pick a reason and click **Send Report**.
3. On a staff account, click the alert or run `/reports`, open the case and click **Claim**.
4. Click **Resolve**, type a reason and confirm. The reporter gets the reason in chat.

## Command clashes

`/report` and `/reports` are aliases. If another proxy plugin already owns one, the console warns you and the full names `/glacierreport` and `/glacierreports` keep working. Change or clear the aliases in `general.aliases` of `modules/reports.yml` and `modules/staff.yml`. Aliases are read once at startup.

## Upgrading from the old GlacierReports

This covers the old single-file plugin, versions 2.x. Replace the JAR and start the proxy.

- `config.properties` is turned into the new YAML files and kept as `config.properties.old`.
- The database tables are the same, so case numbers, statuses, claims, notes and the whole journal carry over.
- The old permissions carry over: `glacierreports.manage` and `glacierreports.supervise` are written into the new files, and `glacierreports.submit` too if reporting needed a permission. Your groups keep working.
- The old `/report --mine` style flags still work.

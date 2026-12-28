---
title: Introduction
description: What GlacierReports does, where it runs and how a report travels from a player to a decision.
product: reports
section: Start
order: 1
---

GlacierReports handles player reports for a whole network from the proxy. Players pick who to report from a menu of everyone online, choose a reason and send it. Staff on any server get an alert, open the case, claim it and close it with a reason the reporter can read. Nothing is installed on the backend servers.

It runs on Velocity, BungeeCord and its forks, and WaterdogPE, from one JAR. It uses the same module system, file layout, colors and command style as [GlacierHub](/docs/hub/introduction), [GlacierStaff](/docs/staff/introduction), [GlacierMarket](/docs/market/introduction) and [GlacierShards](/docs/shards/introduction).

## How a report runs

![The staff queue, with an urgent case nobody has claimed](/shots/reports/hero-queue.webp)

1. **Pick a player.** `/report` opens a list of everyone online on the network, with their skins. Players can search it, or skip it with `/report <name>`.
2. **Pick a reason.** Reasons come from `modules/reports.yml`. Each one sets the priority the case starts at.
3. **Check and send.** The review screen shows what's about to be sent. Details are optional unless you make them required.
4. **Staff hear about it.** Everyone with the staff permission gets a clickable alert, on whichever server they're on.
5. **Claim and decide.** A moderator claims the case so nobody else works on it, then resolves or dismisses it, optionally with a reason.
6. **The reporter hears back.** They're told when the case is claimed and when it's decided. They see the reason, never the moderator's name, and never staff notes.

## What players see

The same menu is drawn three ways, so every action has its own button:

| Client | What they get |
| --- | --- |
| Java 1.13+ with PacketEvents on the proxy | Chest menus, dialogs for typing on 1.21.6+, anvils on older clients |
| Bedrock on WaterdogPE | Forms |
| Anything else | Clickable chat |

See [reporting and the queue](/docs/reports/reporting) for every screen.

## What you get

| Area | Modules |
| --- | --- |
| Reporting | `reports` |
| Working cases | `staff`, `alerts` |
| Evidence and records | `chatlog`, `discord` |

All six are described in [modules](/docs/reports/modules).

## GlacierReports or GlacierStaff reports

GlacierStaff has its own reports module, which runs on each backend server. GlacierReports runs once on the proxy and covers every server behind it. Pick one. Both answer `/report` and `/reports`, and the proxy sees the command first, so with both installed GlacierStaff's module never gets the command.

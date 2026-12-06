---
title: Introduction
description: What GlacierStaff covers, what it needs, and how it behaves without optional plugins.
product: staff
section: Start
order: 1
---

GlacierStaff is a staff and moderation plugin for Paper and Folia. It ships as a single JAR with 24 modules: vanish, staff mode, freeze, invsee, inventory snapshots, native punishments with appeals, reports, replays, mining review, modmail, staff chat, notes, alt alerts, staff 2FA and Discord webhooks. Every module except Core can be turned on or off while the server runs.

It shares its architecture with [GlacierHub](/docs/hub/introduction): the same module system, storage engine, command framework, language files and API style.

## What you get

| Area | Modules |
| --- | --- |
| Being invisible and equipped | `vanish`, `staffmode`, `staffutils` |
| Investigating | `freeze`, `invsee`, `inventory`, `replays`, `mining`, `cps`, `altdetect` |
| Acting | `punish`, `chatcontrol`, `randomtp` |
| Hearing from players | `reports`, `modmail`, `socialspy` |
| Coordinating staff | `staffchat`, `staff`, `notes`, `logs`, `staffactivity` |
| Securing staff accounts | `staffauth`, `discord` |
| Running the plugin | `core` |

The [module reference](/docs/staff/modules) covers each one.

## Requirements

- Paper 1.13.2 or newer (tested through 26.x), or Folia 1.19.4+
- Java 8 or newer. Folia needs Java 17+

Optional, used when present:

| Plugin or service | Used for |
| --- | --- |
| PlaceholderAPI | Seven module expansions and placeholders in messages |
| ProtocolLib | Packet-level vanish and CPS, client-side staff hotbar, player replicas in replays, packet sidebar HUD on Folia |
| GlacierHub | Hub reports go to the Reports queue, hub private messages show in Social Spy |
| Redis | Staff chat, modmail alerts, freeze chat and vanish/freeze/staff-mode state across servers |

### Without ProtocolLib

Everything still works, with fallbacks:

- Vanish and CPS use Bukkit events instead of packets.
- Staff Mode puts its tools in the real inventory, journalled to disk first.
- Replays show particle actors instead of player replicas.
- The Folia staff HUD uses the action bar instead of the sidebar.

## Folia

Folia is detected on startup. GlacierStaff switches to region and entity schedulers, uses async teleports and runs console commands on the global thread. There's nothing to configure.

## Where to go next

1. [Install it](/docs/staff/installation).
2. Decide on [punishments](/docs/staff/moderation): native mode, or your existing plugin.
3. Walk your team through the [staff tools hub](/docs/staff/staff-tools).
4. On a network, set up [Redis](/docs/network/redis) and [shared storage](/docs/network/storage).

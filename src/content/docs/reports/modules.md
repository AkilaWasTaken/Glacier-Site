---
title: Modules
description: All 6 GlacierReports modules, what each does and where to configure it.
product: reports
section: Reference
order: 1
---

Each module has an ID, a config file at `modules/<id>.yml` and, for the ones that send messages, a language file at `lang/en/<id>.yml`. Turn them on or off in `modules.yml` or from `/reports modules`, and reload one with `/reports reload <id>`.

When a module is off, its commands stay registered and answer that the module is disabled. Turning it back on needs no restart.

## Defaults

All modules start enabled except `discord`, which needs a webhook first. `core` is always on and isn't listed in `modules.yml`.

![The module menu, with Discord off](/shots/reports/modules-menu.webp)

## Reference

| ID | Name | What it does | Guide |
| --- | --- | --- | --- |
| `core` | Core | `/reports` help, the module menu, status and reload. Owns the menu frame and shared buttons | |
| `reports` | Reports | `/report`, the player list, reasons, review, receipts and the player's own reports | [For players](/docs/reports/reporting#for-players) |
| `staff` | Staff | The queue, the case screen, claims, decisions, notes, priority, history, stats, expiry and stale claims | [For staff](/docs/reports/reporting#for-staff) |
| `alerts` | Alerts | Staff alerts, reporter updates, the join summary and `/reports alerts` | [Alerts](/docs/reports/reporting#alerts) |
| `chatlog` | Chat Log | Keeps recent chat in memory and attaches it to new reports | [Chat log](/docs/reports/reporting#things-that-happen-on-their-own) |
| `discord` | Discord | Posts reports and decisions to a Discord webhook | [Discord](/docs/reports/networks#discord) |

## How they depend on each other

None of them need another to start.

- Without `staff`, reports are still saved and players can follow them, but nobody can work the queue.
- Without `alerts`, staff only find new cases in the queue, and reporters only see updates in `/report mine`.
- Without `chatlog`, reports arrive with no chat attached. `general.attach-chat` in `modules/reports.yml` turns attaching off while keeping the module.
- `core` owns `/reports`. The staff and alerts modules add their words to it, so `modules`, `reload` and `status` keep working with everything else off.

---
title: Commands and permissions
description: Both GlacierReports commands, every subcommand and alias, and every permission node.
product: reports
section: Reference
order: 2
label: Commands
---

GlacierReports has two commands. `/glacierreport` is for players and has the alias `report`. `/glacierreports` is for staff and has the alias `reports`. The aliases are set in `general.aliases` of `modules/reports.yml` and `modules/staff.yml`. If another proxy plugin already owns an alias, the console says so and the full name keeps working.

When a module is off, its words still exist and answer that the module is disabled. Case numbers can be written as `41` or `#41`. Tab completion covers subcommands, online names, views and priorities.

## Players

| Command | Does |
| --- | --- |
| `/report` | Open the player list |
| `/report <player> [details]` | Report someone by name. The rest of the line becomes the details |
| `/report mine` | Your reports and what happened to them. Also `history` and `--mine` |
| `/report view <number>` | One of your reports and its timeline. Also `status` and `--status` |
| `/report evidence <number> [text]` | Add evidence to an open report. Without text, a text box opens |
| `/report help` | The list above |

## Staff

| Command | Does |
| --- | --- |
| `/reports` | Open the queue |
| `/reports <number>` | Open a case |
| `/reports <view>` or `/reports queue <view>` | Open a tab: `active`, `unassigned`, `mine`, `urgent`, `closed` or `all` |
| `/reports view <number>` | Open a case. Also `case` and `open` |
| `/reports claim <number>` | Take a case |
| `/reports release <number>` | Put it back in the queue |
| `/reports resolve <number> [reason]` | Close it as acted on. The reporter sees the reason |
| `/reports dismiss <number> [reason]` | Close it with no action |
| `/reports reopen <number> [reason]` | Reopen a closed case. Supervisors only |
| `/reports note <number> [text]` | Add a note only staff can read |
| `/reports priority <number> [level]` | `normal`, `elevated`, `high` or `urgent`. Without a level, a menu opens. Also `prio` |
| `/reports player <name>` | Every case against a player. Also `history` |
| `/reports server <name>` | Every case from a backend server |
| `/reports stats` | Totals, average time to close and the top moderators of the last 30 days. Also `summary` |
| `/reports alerts [on\|off]` | Mute or unmute your own alerts. Also `notify` |

Without a reason, `resolve`, `dismiss` and `reopen` ask for one in a text box, the same as clicking in the menu. `claim` and `release` act straight away and open the case. Staff commands need a player, since every case records who acted.

## Admin

| Command | Does |
| --- | --- |
| `/reports modules` | A menu of modules to switch on and off. From the console, a list |
| `/reports modules <module> [on\|off]` | Switch one module. Without `on` or `off`, it flips. The choice is saved to `modules.yml` |
| `/reports reload [module\|all]` | Reload one module, or (`all`, or nothing) read the files again and restart every running module |
| `/reports status [module]` | Version, proxy, storage and which modules run, or one module's state. Also `version` |
| `/reports help` | Every subcommand you can use |

## Permissions

| Permission | Gives |
| --- | --- |
| `glacierreports.staff.manage` | The queue, every case action except reopen, alerts and the join summary |
| `glacierreports.staff.supervise` | Act on cases someone else claimed, and reopen closed cases |
| `glacierreports.exempt` | Can't be reported, and doesn't appear in the player list |
| `glacierreports.admin` | `modules`, `reload` and `status` |

Every player can report by default. Set `general.permissions.submit` in `modules/reports.yml` to require a permission. Every node can be renamed in its module file:

| Node | File and key |
| --- | --- |
| submit | `modules/reports.yml` `general.permissions.submit` |
| exempt | `modules/reports.yml` `general.permissions.exempt` |
| manage, supervise | `modules/staff.yml` `general.permissions` |
| receiving alerts | `modules/alerts.yml` `general.permissions.receive` |
| admin | `modules/core.yml` `general.permissions.admin` |

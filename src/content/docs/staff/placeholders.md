---
title: Placeholders
description: The seven PlaceholderAPI expansions GlacierStaff registers.
product: staff
section: Reference
order: 3
---

With PlaceholderAPI installed, seven modules register their own expansion while they're enabled. Each module's config lists its full set.

Most per-player placeholders also take a target: add `_<player>`, as in `%glacierstafffreeze_status_Steve%`.

## Vanish

| Placeholder | Value |
| --- | --- |
| `%glacierstaffvanish_status%` | `vanished` or `visible` |
| `%glacierstaffvanish_active_count%` | Vanished staff online |
| `%glacierstaffvanish_active_list%` | Their names, comma-separated |

## Staff Mode

| Placeholder | Value |
| --- | --- |
| `%glacierstaffstaffmode_status%` | `ON` or `OFF` |
| `%glacierstaffstaffmode_online_count%` | Players in staff mode |
| `%glacierstaffstaffmode_online_list%` | Their names, comma-separated |

## Staff list

| Placeholder | Value |
| --- | --- |
| `%glacierstaffstaff_online_count%` | Online staff |
| `%glacierstaffstaff_online_list%` | Their names, comma-separated |
| `%glacierstaffstaff_name%` | Your name, or another player's with `_<player>` |

Staff with `glacierstaff.staff.staff.skip` are left out.

## Freeze

| Placeholder | Value |
| --- | --- |
| `%glacierstafffreeze_status%` | `Frozen` or `Not Frozen` |
| `%glacierstafffreeze_isfrozen%` | `true` or `false` |
| `%glacierstafffreeze_timeleft%` | Time left, such as `4m 12s`. Blank if none or permanent |
| `%glacierstafffreeze_count%` | Frozen players |
| `%glacierstafffreeze_list%` | Their names, comma-separated |

## CPS

| Placeholder | Value |
| --- | --- |
| `%glacierstaffcps_current%` | Current clicks per second |
| `%glacierstaffcps_max%` | Highest CPS this session |
| `%glacierstaffcps_vl%` | Violation level |

## Logs

| Placeholder | Value |
| --- | --- |
| `%glacierstafflogs_count%` | Log entries for the viewing player |
| `%glacierstafflogs_latest%` | Their latest log message |
| `%glacierstafflogs_latesttype%` | Its type |
| `%glacierstafflogs_latesttime%` | Its timestamp |
| `%glacierstafflogs_total%` | Log entries across all players |

## Chat Control

| Placeholder | Value |
| --- | --- |
| `%glacierstaffchatcontrol_chat_status%` | Whether chat is muted |
| `%glacierstaffchatcontrol_chat_mute_remaining%` | Time left on the chat mute |

## Message tokens

GlacierStaff's own messages use `{name}` tokens, such as `{player}` or `{display}`. PlaceholderAPI output text is also in the language files, so it can be translated.

---
title: Staff tools and utilities
description: The staff hub, player workbench, Staff Mode, vanish levels, teleports, waypoints and the duty HUD.
product: staff
section: Guides
order: 5
label: Staff tools
---

## The staff hub

`/staff` (or `/stafftools`) opens the GlacierStaff hub. From there staff reach reports, mining, replays, Helpop, and the moderation, travel and settings pages. It only shows the routes the viewer has permission for.

![The staff hub with the server overview](/shots/staff/hero-workbench.webp)

```text
/stafftools players
/stafftools players Ste
/stafftools player Steve
```

## The player workbench

![Everything about one player in one menu](/shots/staff/workbench.webp)

`/stafftools player <name|UUID>` opens one player's workbench. It carries that player into every tool, so you don't retype names:

reports · mining · replays · invsee · snapshots · punishments · notes · logs · alts · CPS · freeze · staff activity · watchlist

Other menus link back to the same workbench: heads in the staff list, alt-account and watchlist join alerts, and the logs, inventory, reports and ModMail menus.

## Staff Mode

![The Staff Mode hotbar](/shots/staff/staff-mode.webp)

```text
/staffmode toggle
```

Staff Mode swaps your inventory for staff tools. Your real inventory is journalled to `recovery/staffmode/` first, so a crash can't lose it. With ProtocolLib the tools are shown as a client-side hotbar and your real items never leave your inventory.

The default tools:

| Tool | Does |
| --- | --- |
| Compass | Opens the staff hub. Right-click a player to open their workbench |
| Vanish | Toggles vanish |
| Freeze | Freezes the player you click |
| Invsee | Opens the clicked player's inventory |
| Random TP | Jumps to a random player |
| CPS | Checks the clicked player's CPS |
| Reports | Opens the queue, or the clicked player's reports |
| Mining | Opens mining review, or the clicked player's cases |
| Punish | Opens the punishment menu for the clicked player |

Existing configs can fill free slots with the newer shortcuts, or opt out with `general.staffmode.fill-empty-shortcuts`.

## Vanish and visibility levels

![Vanishing and coming back](/shots/staff/vanish.webp)

```text
/vanish
/vanish list
```

Vanished staff are hidden from players who join later too. While vanished you don't pick up items and aren't targeted by mobs. With ProtocolLib, your sounds and particles are hidden as well.

Levels 1 to 10 decide who sees whom:

| Permission | Meaning |
| --- | --- |
| `glacierstaff.staff.vanish.level.<1-10>` | The level you vanish at |
| `glacierstaff.staff.vanish.see.level.<1-10>` | You can see vanished staff up to this level |
| `glacierstaff.staff.vanish.see` | Same as `see.level.1` |

With ProtocolLib, vanish also hides you from the tab list, entity spawns, metadata and equipment at packet level. Each is a switch under `packets` in `modules/vanish.yml`.

## Teleports

| Command | Does |
| --- | --- |
| `/seen <player\|uuid>` | Last-seen time and location |
| `/tpoffline <player\|uuid>` | Go to where an offline player was last recorded |
| `/tppos <x> <y> <z> [world]` | Coordinates, `~relative` or `^local` |
| `/tpworld <world>` | A loaded world's spawn |
| `/top` | The highest safe spot in your column |
| `/stafftools back` | Step back through your completed staff teleports |

`/tpoffline` uses the last location Staff Utilities recorded. Existing players get one when they leave or at the next checkpoint (`checkpoint-interval`, 2 minutes by default) after you install. Teleporting to online players needs `glacierstaff.staff.staffutils.teleport-player`; offline needs `glacierstaff.staff.staffutils.location`.

## Waypoints

```text
/stafftools waypoint save mine-entrance
/stafftools waypoint go mine-entrance
/stafftools waypoint delete mine-entrance
/stafftools waypoints
```

Waypoints are private to each staff member and survive restarts. `max-personal-waypoints` caps them at 24 by default.

## AFK

Anyone can run `/afk`. Players are also marked AFK after `idle-after` (5 minutes by default). Random TP skips AFK players unless you turn that off.

## The duty HUD

![The duty sidebar and action bar](/shots/staff/staff-hud.webp)

`/staffhud` opens the HUD settings. Pick one with:

```text
/staffhud auto
/staffhud actionbar
/staffhud scoreboard
/staffhud both
/staffhud off
```

By default the HUD only shows while you're on duty, and it leaves another plugin's sidebar alone (`respect-existing-scoreboard`). On Folia the sidebar is drawn with ProtocolLib and falls back to the action bar.

## Staff list

`/stafflist` opens a filterable menu of online staff. Left-click a head to open their workbench, right-click to teleport. Both actions are set under `actions` in `modules/staff.yml`.

The list shows online players with `glacierstaff.staff.staff.listed`, which `glacierstaff.admin` includes. Give `glacierstaff.staff.staff.skip` to anyone who should stay off it, such as an owner account.

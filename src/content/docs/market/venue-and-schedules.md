---
title: Venue and schedules
description: Spawn points, the display stand, entrance, exit and auctioneer NPCs, and opening auctions on a timetable.
product: market
section: Guides
order: 3
label: Venue and schedules
---

## The venue

![An auctioneer NPC at the venue](/shots/market/npcs.webp)

Each auction has five points, saved in its own file. Stand on the spot and run:

```text
/bmvenue set <point> <auction>
```

| Point | What it does |
| --- | --- |
| `spawn` | Where players are sent when they join, with `joining.teleport-on-join` |
| `display` | A floating lot and a live board of the highest bid, the bidder and the time left. Click it to open the bidding menu |
| `entrance` | An NPC players click to join |
| `exit` | An NPC players click to leave |
| `auctioneer` | An NPC players click to open the bidding menu |

`/bmvenue info <auction>` lists every point, `/bmvenue tp <point> <auction>` takes you there and `/bmvenue clear <point> <auction>` unsets one.

### NPCs

NPCs are set per auction:

```yaml
npcs:
  entrance:
    enabled: true
    location: ""
    entity: VILLAGER
    name:
      - "&#A0B4C8&lAuction Guard"
      - "&#94A3B8Click to enter"
```

`entity` takes any living mob, such as `VILLAGER`, `WANDERING_TRADER` or `WITCH`. Add as many `name` lines as you like. NPCs have their AI off, can't be hurt or pushed, and aren't saved with the world, which means a crash doesn't leave duplicates behind. They respawn when their chunk loads. Run `/bmvenue respawn` after editing a file by hand.

NPCs stand there all the time, whether or not their auction is running. The display stand only shows while its auction runs. Its text lives in `lang/en/venue.yml`. Its height and refresh rate are set in `modules/venue.yml`.

## Schedules

![Switching schedules on from the editor](/shots/market/schedules.webp)

Schedules live in `modules/scheduler.yml`. Each one opens one auction:

```yaml
warnings: [ "10m", "5m", "1m" ]
schedules:
  nightly:
    auction: example
    when: "0 20 * * *"
    enabled: true
  weekend:
    auction: example
    when: "30 18 * * SAT,SUN"
  rolling:
    auction: example
    when: "every 3h"
```

`when` is a cron expression or an interval:

| `when` | Runs |
| --- | --- |
| `0 20 * * *` | Every day at 20:00 |
| `30 18 * * SAT` | Every Saturday at 18:30 |
| `0 */4 * * *` | Every 4 hours, on the hour |
| `0 21 1,15 * *` | The 1st and 15th of each month at 21:00 |
| `@daily` | Midnight. `@hourly`, `@weekly` and `@monthly` work too |
| `every 3h` | Three hours after the last run, counted across restarts |

The five cron parts are minute, hour, day of month, month and weekday. Names (`MON`, `JAN`), ranges (`1-5`), lists (`1,15`) and steps (`*/4`) work. Times use `time-zone` from `settings.yml`.

`warnings` tells the whole server how long until a scheduled auction opens. A schedule whose auction is already running, or has `enabled: false` in its own file, is skipped for that run.

### In game

| Command | Does |
| --- | --- |
| `/bmschedule next` | When the next auction opens |
| `/bmschedule list` | Every schedule with its next run |
| `/bmschedule editor` | A menu to pause, run and delete schedules |
| `/bmschedule add <id> <auction> <when>` | Add or replace one, like `/bmschedule add rolling example every 3h` |
| `/bmschedule remove <id>` | Delete one |
| `/bmschedule run <id>` | Open its auction now |

Changes from commands or the menu are saved straight to `modules/scheduler.yml`, which rewrites the file without its comments.

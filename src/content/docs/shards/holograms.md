---
title: Holograms
description: Leaderboard, boost and zone holograms drawn by DecentHolograms, placed and moved in-game.
product: shards
section: Guides
order: 4
label: Holograms
---

The Holograms module puts floating text in the world: the richest players board, the running boost, or a sign for an AFK zone. GlacierShards decides what they say and redraws them, and [DecentHolograms](https://www.spigotmc.org/resources/96927/) draws them. Install DecentHolograms next to GlacierShards. Without it the module stays on, but holograms aren't shown and `/shardholo create` says why.

## Placing one

Stand where it should go and run one of these:

```text
/shardholo create spawn-top top
/shardholo create afk-sign zone spawn
```

The hologram goes just above your head, so its bottom line doesn't sink into the floor. `top` shows the leaderboard. `zone <zone>` shows that zone's display name, what it pays, how many players are inside, and a boost line while a boost runs. A paused zone says so. `boost` shows the server-wide boost and when it ends, or that none is running. Leave the zone out while standing in one to use that zone.

| Command | Does |
| --- | --- |
| `/shardholo [list]` | Every hologram, what it shows and where. Click one to teleport there |
| `/shardholo create <name> <top\|boost\|zone> [zone]` | Place one above you |
| `/shardholo move <name>` | Move one above you |
| `/shardholo teleport <name>` | Go to one |
| `/shardholo delete <name>` | Remove one |

All of them need `glaciershards.manage.holograms.edit`. Second names: `create` is also `add`, `move` is `movehere`, `teleport` is `tp` and `delete` is `remove`. `top` is also `leaderboard`.

## Settings

In `modules/holograms.yml`:

| Option | Means |
| --- | --- |
| `refresh-rate` | How often holograms are redrawn, at least every 1s. `5s` by default. The board itself only changes as often as `refresh-rate` in `modules/leaderboard.yml` |
| `leaderboard.size` | Players a leaderboard hologram lists, up to 20 |
| `line-height` | Space between lines, used to place new holograms above your head. Match `line-height` in DecentHolograms' config |

The lines are in `lang/en/holograms.yml` under `hologram:`. The leaderboard has a header, an entry for the top three, an entry for the rest, an empty line for ranks nobody holds yet, and a footer. PlaceholderAPI placeholders work in every line, and DecentHolograms fills them in for each viewer, so a line like `You have %glaciershards_balance_formatted%` shows each player their own balance.

## Where they're kept

Holograms live in `holograms.yml`, not in DecentHolograms' own files. GlacierShards creates them again every time the module starts, and puts them back if DecentHolograms reloads. Edit the file by hand and run `/glaciershards reload holograms`, or use the commands. Saving from the game rewrites the file without its comments.

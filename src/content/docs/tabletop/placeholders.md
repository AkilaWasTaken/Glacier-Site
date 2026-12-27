---
title: Placeholders
description: Every PlaceholderAPI placeholder GlacierTabletop registers.
product: tabletop
section: Reference
order: 3
---

They work as soon as PlaceholderAPI is installed.

| Placeholder | Value |
| --- | --- |
| `%glaciertabletop_playing%` | Players in a match |
| `%glaciertabletop_matches%` | Running matches |
| `%glaciertabletop_tables%` | Open tables |
| `%glaciertabletop_game%` | The game the player is in or watching, or nothing |
| `%glaciertabletop_wins%` | Matches won, over every game |
| `%glaciertabletop_losses%` | Matches lost |
| `%glaciertabletop_draws%` | Draws |
| `%glaciertabletop_played%` | All of them together |
| `%glaciertabletop_streak%` | The best win streak |
| `%glaciertabletop_rating_<game>%` | The player's rating in one game |
| `%glaciertabletop_top_<game>_<place>_name%` | Who holds a place, such as `top_chess_1_name` |
| `%glaciertabletop_top_<game>_<place>_rating%` | Their rating |
| `%glaciertabletop_top_<game>_<place>_wins%` | Their wins |

`wins`, `losses`, `draws`, `played` and `streak` take a game too: `%glaciertabletop_wins_chess%`. Use the command names from [the games](/docs/tabletop/games). An empty place shows `-`.

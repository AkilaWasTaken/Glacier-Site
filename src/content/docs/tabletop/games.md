---
title: The games
description: All twelve games, their players, clocks and options.
product: tabletop
section: Guides
order: 1
label: Games
---

![Chess](/shots/tabletop/board-chess.webp)
![Checkers](/shots/tabletop/board-checkers.webp)
![Four in a Row](/shots/tabletop/board-fourinarow.webp)
![Tic-Tac-Toe](/shots/tabletop/board-tictactoe.webp)
![Reversi](/shots/tabletop/board-reversi.webp)
![Battleship](/shots/tabletop/board-battleship.webp)
![Poker](/shots/tabletop/board-poker.webp)
![Rock Paper Scissors](/shots/tabletop/board-rps.webp)
![Pig Dice](/shots/tabletop/board-pig.webp)
![Memory](/shots/tabletop/board-memory.webp)
![Dots and Boxes](/shots/tabletop/board-dotsandboxes.webp)
![Mancala](/shots/tabletop/board-mancala.webp)

| Game | Command | Players | Turn | Match clock |
| --- | --- | --- | --- | --- |
| Chess | `/chess` | 2 | 60s | 600s |
| Checkers | `/checkers` | 2 | 45s | Off |
| Four in a Row | `/fourinarow` | 2 | 25s | Off |
| Tic-Tac-Toe | `/tictactoe` | 2 | 20s | Off |
| Reversi | `/reversi` | 2 | 40s | Off |
| Battleship | `/battleship` | 2 | 45s | Off |
| Poker | `/poker` | 2 to 6 | 30s | Off |
| Rock Paper Scissors | `/rps` | 2 | 15s | Off |
| Pig Dice | `/pig` | 2 to 6 | 30s | Off |
| Memory | `/memory` | 2 | 30s | Off |
| Dots and Boxes | `/dotsandboxes` | 2 | 25s | Off |
| Mancala | `/mancala` | 2 | 30s | Off |

Both times are per player. Change them with `turn-time` and `total-time` in `modules/<game>.yml`.

## Options

| Game | Option | Default | What it does |
| --- | --- | --- | --- |
| Poker | `start-chips` | 1000 | Chips every player starts with. They aren't money: the stake is the buy-in |
| Poker | `big-blind` | 20 | The opening big blind. The small blind is half |
| Poker | `blinds-up-every` | 6 | Blinds rise by half after this many hands. 0 = never |
| Poker | `max-hands` | 40 | After this many hands the chip leader wins |
| Poker, Pig Dice | `max-seats` | 6 | Most players at one table, 2 to 6 |
| Pig Dice | `target` | 50 | Points needed to win |
| Rock Paper Scissors | `best-of` | 3 | Rounds in a match. Odd numbers up to 11 |
| Mancala | `seeds` | 4 | Seeds in each pit at the start |

Every game also has `draw-offers`, which shows or hides the Offer draw button, and `icon`, the item that spins above its tables in the world.

## Rules worth knowing

- **Chess** ends in a draw on stalemate, the same position three times, fifty quiet moves, or when neither side can mate.
- **Checkers** forces jumps.
- **Battleship** gives another shot after every hit.
- **Mancala** gives another turn when your last seed lands in your own store.
- **Poker** has side pots, so a player who is all in can only win what they matched.

`/<game> rules` shows the rules in chat, and the Rules button shows them during a match.

## Turning a game off

Set it to `false` in `modules.yml` or click it in `/glaciertabletop modules`. Running matches of that game are called off and the stakes are returned.

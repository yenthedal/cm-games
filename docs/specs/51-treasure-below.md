# Spec: Treasure Below (game 51)

**Engine:** Map. **Mode:** solo or team on one device. **Time:** 13 minutes.
**Hidden concept:** the cost of digging blind, and subsurface utility engineering (SUE), shown only at the reveal.
**Why it is needed:** crews dig from old drawings. One struck pipe costs far more than finding out first.

## Story and rules shown to players
Granny buried 6 lunch boxes of savings in her garden and forgot where. Other things are down there too.
1. Each box is worth 40 coins. Finish with as many coins as you can.
2. Listen (1 coin) tells you if something hard is below. Peek (3) shows exactly what. Dig (4) opens the ground.
3. If you dig into something that is not a box, it costs 25 coins.

## Numbers
- Garden: 7 by 8 squares. 6 boxes. Start each round with 80 coins. The final coins of both rounds are added.
- Round 1: 5 minutes. Round 2: 4 minutes. When time ends, the coins in hand are kept. Players can also stop early.
- Coins cannot go below 0. The round ends when the player cannot pay for a peek, listen or dig, or when all boxes are found.

## What is below (made from the game code)
| Round | Lines | Old sketch | Twist |
|---|---|---|---|
| 1 | Iron pipe across, wire down | Pipe right, wire one column off | Rain after 24 actions or half time. A 3 by 3 patch turns to wet clay, where listening always sounds soft |
| 2 | Iron pipe with a bend, wire across, plastic pipe down | Wire right, plastic one column off, iron pipe missing | Wet patch from the start. Listening cannot hear plastic |

- Each line has one sign on the surface where it enters (tap, meter box, blue cap). The sign is always right. The sketch may not be.
- Lines are continuous. Boxes never share a square with a line. In each round 2 boxes lie in the wet patch.

## Fair target
A "careful neighbour" in code plays each garden with the same information as the player: reads signs, listens square by square, skips squares on a known line, peeks when a sound touches another sound, and digs only when sure. Tests check that this always beats digging blind and that it never hits a line in codes 1 to 99. It is a good target, not the maximum, so a sharp player can beat it.

Stars per round: 3 at 90% of the neighbour's coins, 2 at 65%, 1 otherwise.

## Reveal
The opened garden, a bill for the player beside the neighbour's, and the four ways of knowing: old drawings, signs on the surface, listening, and peek holes (quality levels D, C, B, A).

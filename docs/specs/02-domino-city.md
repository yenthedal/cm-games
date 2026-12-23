# Spec: Domino City (game 2)

**Engine:** Puzzle. **Mode:** solo or team on one device. **Time:** 13 minutes.
**Hidden concept:** critical path (shown only at the reveal).
**Why it is needed:** teams often watch the biggest or busiest job. The job that delays handover is whichever one sits on the longest chain.

## Story and rules shown to players
A tin town runs on clockwork. A tin crow with a spanner wants the evening bell to ring late.
1. Each toy waits for every rod pointing at it, then runs for the ticks on its badge.
2. Guards cost 3 coins each. Place them, then let the crow in.
3. He jams the unguarded toy that hurts most. Every tick the bell is late costs 20 coins.

## Numbers
- 50 coins per town. Coins left are the score, and the highest total wins.
- Round 1: 4 towns, 5 minutes, small spanner (jams for 1 tick).
- Round 2: 3 towns, 4 minutes, big spanner (jams for 2 ticks).
- "Test run" shows the town without the crow. It is free and unlimited.
- If time runs out, the current guards are locked and each later town gets 20 seconds.

## Towns (made from the game code, the same for every team)
| Town | Toys | Special point |
|---|---|---|
| 1 | 5 | One clear chain |
| 2 | 7 | The slowest toy is not on the chain, so "guard the slow ones" fails |
| 3 | 8 | Two chains tie for longest, so both need guards |
| 4 | 8 | Town 3 again, with one toy oiled. Last town's guards are still standing, and the chain has moved |
| 5 to 7 | 7, 8, 9 | The big spanner makes nearly-longest chains matter too |

## Best path
Delay caused by jamming a toy = jam ticks minus the toy's spare ticks, never below 0. The best guard set is the cheapest total of guards plus the worst delay left. The tests check it against every possible guard set, for game codes 1 to 99.

## Stars per round
3 stars: at least 95% of the best coins. 2 stars: at least 82%. 1 star: any other finish.

## Reveal
Each town is drawn again with the player's guards and the true chain. Site example: a late lift shaft stops lift fitting, testing and handover, while the painting next door can wait a week unnoticed.

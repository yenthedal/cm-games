# Domino City (game 2)

Draft: not tested with players.

## How it works
- Each toy waits for all rods pointing at it, then runs for the ticks on its badge. When the last toys stop, the bell rings.
- Each town starts with 50 coins. A guard costs 3. The crow jams the unguarded toy that delays the bell most, for 1 tick in round 1 and 2 ticks in round 2. Each late tick costs 20.
- **Best path:** jamming a toy delays the bell by the jam minus the toy's spare ticks. The code guards every toy that would do harm above a limit, tries every limit, and keeps the cheapest. Tests compare this with every possible guard set for game codes 1 to 99.
- The result code carries total coins from all 7 towns. The best total changes a little with the game code, so give every team the same one. For code 1 it is 257.
- Stars: 3 at 95% of the best coins, 2 at 82%, 1 for any other finish. Guarding everything earns 1 star.
- If the host skips, towns not played count as having no guards, except that guards already placed in the current town are kept.

## Why it is needed
**Concept: the critical path and float.** Teams tend to watch the biggest or slowest job. The finish date is set by the longest chain, which can include small, quick jobs. The mistake it prevents is chasing a visible job that has time to spare while a small job on the chain slips.

Round 2 adds the second lesson: when delays are larger, chains that are nearly the longest matter too.

## How to run it
| Minute | What to do |
|---|---|
| 0 to 1 | One device per team, same game code. Read the three rules aloud. |
| 1 to 6 | Round 1: four towns. Point out the free test run once. If time ends, each later town gets 20 seconds. |
| 6 to 10 | Round 2: three towns, bigger spanner. |
| 10 to 13 | Reveal, scoreboard and questions. |

"Host: skip" (tap twice) jumps to the reveal at any time.

**Questions**
1. Which toy looked important but was not?
2. In the last town of round 1, one toy was oiled. Why did your guards have to move?
3. With the bigger spanner, why was guarding one chain no longer enough?

**Common wrong ideas**
- "The slowest job is the critical one." In town 2 it never is.
- "The chain with the most jobs is the longest." Add the ticks, not the toys.
- "The critical path is fixed." Town 4 moves it by making one job faster.
- "There is only one critical path." Town 3 always has two.

# Concrete Clock (game 30)

Draft: not tested with players.

## How it works
- The floor has 24 squares in round 1 (5 minutes) and 20 in round 2 (4 minutes). A filled square earns 10 points.
- A truck takes about 20 seconds to arrive, and the crew takes 9 seconds to empty it. A load goes hard 45 seconds after it was called: minus 10.
- A filled square stays wet at its edges for 40 seconds. White drops count this down, and yellow marks blink on edges that are about to dry. Filling next to a dry square makes a crack: minus 4 for each shared edge.
- Surprises come from the game code: a wedding procession halves truck speed, tea stops the crew for 10 seconds, and hot sun dries everything 1.35 times as fast.
- **Best path:** `best()` in `logic.js` knows the surprises. It calls each truck so that it arrives just as the crew is free, and tries three filling orders. It scores 226 to 240 of 240 in round 1 and at least 176 of 200 in round 2 for codes 1 to 99. It is a very good plan, not a proven maximum, so a team could beat it.
- Tests check that "call every truck at once" scores at least 15% less, and "one truck at a time" at least 60% less.
- Stars: 3 at 85% of the full points, 2 at 60%, 1 otherwise. The code carries both rounds added together.

## Why it is needed
**Concept: concrete pour planning.** Truck timing must match the speed of the crew. The mistakes it prevents are a queue of trucks going stiff at the gate, and a gap in supply that leaves a cold joint in the slab.

One second in the game is about two minutes on site. Real limits depend on the mix, the weather and the project specification.

## How to run it
| Minute | What to do |
|---|---|
| 0 to 1 | One device per team, same game code. Give jobs: one calls trucks, one plants flags, one watches the road. |
| 1 to 6 | Round 1. Say nothing about when to call. |
| 6 to 10 | Round 2: smaller floor, and the sun comes out. |
| 10 to 13 | Reveal. Compare where the striped bars (waiting trucks) are longest. |

"Host: skip" (tap twice) jumps to the reveal at any time.

**Questions**
1. When did you first have too many trucks, and when too few?
2. Which way did you fill the floor, and would you change it?
3. Who on a real site should decide when the next truck leaves the plant?

**Common wrong ideas**
- "More trucks means a faster floor." The crew sets the speed. Extra trucks only wait.
- "Book one truck every so many minutes and relax." The gap has to change when the road or the crew changes.
- "The order of filling does not matter." Long strips dry before the next strip reaches them.

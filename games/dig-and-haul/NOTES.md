# Dig and Haul (game 31)

Draft: not tested with players.

## How it works
- Players choose 1 to 9 trucks and one of two diggers, then watch the day. Waiting trucks show a small z.
- After each day they see the loads, the profit, the minutes trucks stood in line, and the minutes the digger waited.
- **Best path:** trucks ≈ round trip ÷ filling time, then fewer if the earth runs out or if the last truck earns less than its rent.
- With a bridge, each load crosses twice. A 3-minute bridge allows only 40 loads a day, whatever the digger can do.

## Why it is needed
**Concept: fleet balancing, queues and the bottleneck.** It prevents hiring more trucks when the real limit is somewhere else.

## How to run it
| Minute | What to do |
|---|---|
| 0 to 1 | Read the rules. Point at the three facts for the day. |
| 1 to 6 | Six days. Ask who is waiting: trucks or digger? |
| 6 to 10 | Six days with the bridge. |
| 10 to 13 | Reveal. Find the top of the curve, then discuss. |

"Host: skip" (tap twice) jumps to the reveal at any time.

**Questions**
1. What did you look at to choose the number of trucks?
2. What changed when the bridge came?
3. Where is the bottleneck on your site, and what is waiting in front of it?

**Common wrong ideas**
- "The digger must never wait." It is the usual goal, but the last truck can cost more than it brings.
- "A faster machine always helps." Only at the bottleneck.
- "The number of trucks is fixed for the job." It changes with the length of the road.

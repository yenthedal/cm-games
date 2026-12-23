# Opening Night (game 4)

Draft: not tested with players.

## How it works
- Nine jobs lead to opening day. Each starts when the jobs before it finish. Players pay to save days.
- Rent is ₹6k a day. After day 12 there is a further ₹6k a day. The total is speed + rent + late charge, and the lowest wins.
- There are three stops: day 0, 4 and 8. A surprise can add days at day 4 and day 8. Finished jobs are not affected.
- **Best path:** at each stop, the code tries every allowed purchase and keeps the cheapest, using only what is known then. It does not look ahead, so a lucky player can beat it.
- Best totals: round 1 ₹117k, round 2 ₹109k, together ₹226k. The result code carries the sum of both rounds.
- Stars: 3 within ₹5k of the best path, 2 within ₹10k, 1 for any other finish.
- If the host skips, unplayed stops count as buying nothing.

## Why it is needed
**Concept: crashing a schedule.** When a project is late, people often speed up everything, or whatever is cheapest. Money only helps on the jobs that control the finish date, and those can change after each delay. The mistake it prevents is paying overtime on work that already has time to spare.

## How to run it
| Minute | What to do |
|---|---|
| 0 to 1 | One device per team. Read the three rules aloud. Say nothing about which jobs matter. |
| 1 to 6 | Round 1. Let teams argue. If time runs out, choices lock and later stops get 20 seconds. |
| 6 to 10 | Round 2, with new surprises. |
| 10 to 13 | Reveal on every screen. Type the codes into the scoreboard, then use the questions below. |

"Host: skip" (top corner, tap twice) jumps to the reveal at any time.

**Questions**
1. Which purchase was wasted, and how could you have known?
2. Why did the jobs that mattered change after the first surprise?
3. When is it better to accept a late opening?

**Common wrong ideas**
- "Speeding up any job helps." Only the longest chain sets the finish.
- "Buy the cheapest day." A cheap day on a job with time to spare is wasted.
- "Late is always worst." In both rounds the best path opens on day 13, one day late, because another day would cost more than it saves.
- "Every delay needs a reaction." In round 2 the painter surprise usually changes nothing.

# Lazy Genius (game 3)

Draft: not tested with players.

## How it works
- Seven jobs lie on a timeline. Each starts at its earliest hour. Players drag them later, and later jobs are pushed along by their threads.
- No job can be pushed past the end of the day, so players find the jobs that cannot move by trying.
- Each hour of delay is 1 nap. Each hour the day finishes late costs 6.
- Knotted jobs may take one hour more, with an even chance.
- **Best path:** every allowed plan is tried against every knot outcome, and the best average wins. It usually leaves one hour after knotted jobs and pushes the safe jobs to the end.
- Stars compare the plan with the best plan, not the luck. 3 stars at 85%, 2 at 50%.

## Why it is needed
**Concept: float (total float and shared float).** It prevents giving away spare time in a plan before anyone checks which later job was relying on it.

## How to run it
| Minute | What to do |
|---|---|
| 0 to 1 | Read the rules. Slide one job as a demonstration. |
| 1 to 6 | Three days. The first has no knots, so pushing everything works. |
| 6 to 10 | Three days with more knots. Ask nothing yet. |
| 10 to 13 | Reveal. Compare the two plans, then discuss. |

"Host: skip" (tap twice) jumps to the reveal at any time.

**Questions**
1. Which jobs could you never move, and how did you find them?
2. Where did you leave a gap, and why there?
3. On your project, who decides who may use the spare days?

**Common wrong ideas**
- "Float belongs to my trade." It belongs to the chain. Using it takes it from the next job.
- "Zero float is efficient." It is only efficient if nothing ever goes wrong.
- "Start everything early to be safe." That costs money too: materials wait, crews wait and work gets damaged.

# Spec: Concrete Clock (game 30)

**Engine:** Arcade. **Mode:** solo or team on one device. **Time:** 13 minutes.
**Hidden concept:** planning a concrete pour: matching truck deliveries to the speed of the crew (shown only at the reveal).
**Why it is needed:** if trucks bunch up, loads go hard in the queue. If they are late, the last part goes hard and leaves a weak line in the floor.

## Story and rules shown to players
The whole floor must be filled this morning, and the concrete will not wait.
1. Call trucks. Each brings one load, and it goes hard if it waits too long.
2. Tap squares to plant flags. The crew fills them in that order, 10 points each.
3. Fill a square next to one that has already dried, and a crack appears: minus 4. A wasted load: minus 10.

## Numbers (1 second in the game is about 2 minutes on site)
| Thing | Value |
|---|---|
| Floor | Round 1: 6 by 4 squares (24). Round 2: 5 by 4 (20) |
| Time | Round 1: 300 s. Round 2: 240 s |
| Drive to site | 20 s, plus or minus 3 s for each load |
| Drive back | 12 s |
| Filling one square | 9 s |
| A load goes hard | 45 s after it was called |
| A filled square dries at its edges | 40 s after it was finished |
| Trucks | 8, and the plant needs 3 s between calls |
| Flags | up to 3 at a time |

## Surprises (from the game code, announced 8 s before)
- **Wedding procession:** trucks move at half speed for 50 s.
- **Tea:** the crew stops for 10 s.
- **Hot sun:** loads and edges dry 1.35 times as fast for 80 s.

Round 1 has the procession and then tea. Round 2 has the sun and the procession, in either order, and tea outside the hot spell.

## Twist
Calling early and often works at first. Then the road slows down, a queue forms, and full trucks go hard at the gate. In round 2 the sun shortens every limit.

## Best path
A planner that knows the surprises calls each truck so that it arrives just as the crew is free. It fills along the short side, so that each new strip touches the last one while it is still wet. Tests check this for codes 1 to 99, and check that "call everything" and "one truck at a time" both do much worse.

Score is points over both rounds, at most 440. Stars in each round: 3 at 85% of the best possible, 2 at 60%, 1 otherwise.

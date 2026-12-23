# Spec: Lazy Genius (game 3)

**Engine:** Puzzle. **Mode:** Solo or team. **Time:** 13 minutes.
**Hidden concept:** float (total float and shared float) (shown only at the reveal).
**Why it is needed:** It prevents giving away spare time in a plan before anyone checks which later job was relying on it.

## Story and rules shown to players
Golu promised to help with six big days this month. Golu has also bought a hammock.
1. Slide each job later. Every hour of delay is one nap for Golu.
2. Threads tie some jobs together. A job waits for the ones it is tied to.
3. If the day ends late, each hour costs 6 naps.

## Numbers
- Six days, three in each round. Each has 7 jobs of 1 to 3 hours, tied by hand-written links. A day has 6 to 9 working hours.
- Every hour that a job starts later than its earliest start is worth 1 nap. Finishing late costs 6 naps for each hour.
- Round 1: 95 seconds a day, with 0, 1 and 2 knotted jobs. Round 2: 75 seconds a day, with 2, 3 and 3.
- **Twist:** a knotted job has an even chance of taking one hour more. Which knots are real depends on the game code.
- When time runs out, the day starts with the plan as it stands.

## Fair scoring
The best plan is found by trying every allowed plan against every combination of knots. Tests check that on days with knots it beats "push everything to the end" by at least 2 naps on average. Stars compare the average value of the player’s plan with the best one, so bad luck does not cost a star: 3 at 85%, 2 at 50%. The code carries the naps really collected.

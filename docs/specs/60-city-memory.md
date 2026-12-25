# Spec: City Memory (game 60)

**Engine:** Tycoon. **Mode:** Solo or team. **Time:** about 6 minutes: 1 to play, 5 for the last pages and the talk.
**Hidden concept:** event-based data capture (shown only at the reveal).
**Why it is needed:** x

## Story and rules shown to players
One street, one pipe, forty-three years. You decide what the city writes down.
1. At each of 8 stops, tap a tool to write down what you can see, or skip it.
2. You have 8 effort points for the whole street. What is left counts too.
3. What the city forgets is out of focus. That costs coins later.

## Numbers
- All numbers are **game values**, not research results.
- 8 effort points for eight stops. Each point left at the end is 1 coin.
- Effort: photos 1, survey 1 and hand measurement 3 in the open trench (E5, E7). Records 1 (E1). Photos 1, survey 3 (E2). Scan 4 (E3). Test pit 6 (E4). Save the drilled path 2, find the pipe first 4 (E6). Mark as abandoned 1 (E8).
- Each level known at the end is worth 2 coins (4 aspects, 0 to 3).
- E7, before the repair: each missing level of position and material costs 2 coins. The repair then makes old records of them weak (1 at most), and condition starts at 0.
- Condition loses one level for every 4 stops since somebody looked.
- E6: with position under 2 the drill may hit the pipe, 1 time in 2, for 12 coins. A saved path is worth 5.
- E8: the mark is worth 5 if the position is known (2 or more).
- 6 seconds for a stop. If the time ends, the choices so far count.

## Fair scoring
All 1,165 plans that can be paid are tested in code. The best earns 30: photos and survey at E5, hand measurement at E7, the saved path at E6, the mark at E8, nothing else. The next best earns 28. The best plan without E5 earns 22, without E7 23, without both 18. Skipping everything earns -10 on average. Recording everything until the effort is gone earns 18. Stars use the average, so a lucky drill gives no star: 3 stars from 28, 2 from 18.

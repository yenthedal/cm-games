# Spec: Tiny City Yard (game 28)

**Engine:** Puzzle. **Mode:** Solo or team. **Time:** 13 minutes.
**Hidden concept:** site layout planning (shown only at the reveal).
**Why it is needed:** It prevents daily carrying, crossing and waiting that come from stores put down wherever there was space on the first day.

## Story and rules shown to players
The plot is tiny. Everything must fit, and somebody must carry it all.
1. Swap the boxes until people walk as few steps as possible.
2. A string joins two places. Its number is how many trips are made each day.
3. Keep fuel 3 squares away from the kitchen.

## Numbers
- Four yards of 6 by 8 squares, with 7 boxes and 9 spots. People walk around the building, not through it.
- Steps a day = trips × distance, added over 9 strings.
- Fuel less than 3 squares from the kitchen: 80 extra steps.
- Each yard gives 100 × the fewest possible steps ÷ your steps.
- **Twist, yard 4:** the same yard, one month later. The trips change, one empty spot is taken, and each moved box costs 40 steps.
- 135 seconds a yard in round 1, and 110 in round 2. When time runs out, the boxes stay where they are.

## Fair scoring
The shortest walk is exact: the game searches every possible arrangement, and skips only those that cannot win. In yard 4 it starts from your own yard 3. Tests check it against a thousand random plans. Making only the best single swap each time gives about 97 points, and gets stuck short of the best in 4 yards out of 10. Stars: 3 for 188 of 200 in a round, 2 for 164. The code carries the points.

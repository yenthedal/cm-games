# Spec: Less Smoke, Please (game 49)

**Engine:** Puzzle. **Mode:** Solo. **Time:** 13 minutes.
**Hidden concept:** embodied carbon (shown only at the reveal).
**Why it is needed:** It prevents decorating a heavy building with green features while the structure and the foundations carry most of the carbon.

## Story and rules shown to players
Every material makes smoke before it reaches your street. The neighbours would like to see the hills.
1. Tap a floor, then a material. Build the house with as little smoke as you can.
2. Each floor must hold the weight above it, and the money must be enough.
3. You see how much a material smokes after you try it.

## Numbers
- Four houses with 5 floors, two in each round, and 8 materials. The house starts with concrete on every floor.
- A floor must hold everything above it, plus a roof of 1. The bathroom cannot be mud or bamboo.
- Smoke = the smoke of the five materials + 0.6 × the total weight, for the footing in the ground.
- Local stone, mud and bamboo are enough for two floors each. The money is 20 to 25 coins.
- **Twist, round 2:** an old mill is pulled down. Its bricks and rails replace new brick and marble in the shop. They make almost no smoke, but there is only enough for one floor of each.
- Points for a house = 100 × the least possible smoke ÷ your smoke. 115 seconds in round 1, and 92 in round 2. When time runs out, the last plan that stands is built.

## Fair scoring
The least smoke is exact: the game tries every house that stands and can be paid for, and a test checks this against all 32,768 combinations. Changing one floor at a time, always to the best, gets stuck at about 76 points. Stars: 3 for 190 of 200 in a round, 2 for 164. The code carries the points. The smoke numbers are invented for the game. Only their order is realistic, and real values depend on the place and the maker.

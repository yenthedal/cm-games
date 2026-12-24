# Spec: Some Assembly Required (game 34)

**Engine:** Puzzle. **Mode:** Solo or team. **Time:** 13 minutes.
**Hidden concept:** prefabrication, modular construction, module size and logistics limits, tolerance (shown only at the reveal).
**Why it is needed:** It prevents modules that are perfect in the factory and do not fit through the gate.

## Story and rules shown to players
You sell furniture that nobody can lift, to people on the fourth floor. A duck helps.
1. Tap a screw to fix it at home: that costs 1. A screw left for the flat costs the number on it.
2. Boxes fixed together are one piece. Carrying a piece up the stairs costs 4, big or small.
3. A piece above the weight limit does not go up. You keep the pay minus the costs.

## Numbers
- Ten things, five in each round, 7 to 9 boxes with weights 1 to 6. The limit is 9 to 13.
- A screw at home costs 1, in the flat 2 to 8. Each piece on the stairs costs 4.
- The pay is the average cost of the best plan plus 20.
- **Twist, round 2:** 3 to 5 screws are wavy. Fixed at home, one is wrong 1 time in 2. Then it costs its number and 6 more.
- 48 seconds for one, 50 in round 2. If a piece is too heavy when the time ends, it goes up in single boxes.

## Fair scoring
The program checks every combination of screws (up to 4,096) and takes the lowest average cost. Stars count only what your plan costs more on average, so bad luck with a wavy screw does not hurt them: 3 stars up to 10 in a round, 2 up to 30. In 30 game codes, everything in the flat loses 222 and 176. Fixing the dearest screws first until nothing fits loses 27 and 34. Ignoring the crooked walls loses 31, never touching a wavy screw 12.

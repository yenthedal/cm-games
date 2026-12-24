# Spec: Ant Traffic (game 32)

**Engine:** Arcade. **Mode:** Solo or team. **Time:** 13 minutes.
**Hidden concept:** work in progress (WIP), pull vs push, CONWIP, bottleneck, Little’s law (shown only at the reveal).
**Why it is needed:** It prevents a site where everything is started and nothing can be handed over.

## Story and rules shown to players
The queen is hungry. Outside are a million leaves. Inside is one tunnel.
1. Each turn, call 0 to 7 leaves into the nest. They pass three chambers to the queen, who pays 4 for each. After 10 turns the kitchen closes.
2. A chamber moves only a few leaves in a turn. Every leaf that has to wait costs 1.
3. With more than 5 in a chamber, ants climb over each other, and 1 less gets through.

## Numbers
- 10 turns, 0 to 7 new leaves each.
- The slowest chamber moves up to 3 or 4 leaves, the others up to 7. In half of the turns a chamber moves one less.
- +4 for each leaf that reaches the queen, −1 for each leaf that stays in its chamber for a turn. 9 leaves fill a chamber, more are thrown out for 1 each.
- More than 5 in a chamber: one less moves.
- **Twist, round 2:** if there is no stone, one begins to fall in 1 turn of 4. First sand as a warning, then the stone lies for 3 turns, and only 1 leaf passes.
- 20 seconds for a turn, 21 in round 2.

## Fair scoring
The program calculates the average result for every possible nest (1,000 states, and 13 stone states) backwards from the last turn. Stars count what your calls lost on average against the best call: 3 stars up to 10 in a day, 2 up to 30. In 16 game codes, always calling 7 loses 119 and 117. Always calling the speed of the slowest chamber loses 24 and 32. Keeping the number inside constant loses 6 and 17.

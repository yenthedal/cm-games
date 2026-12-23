# Spec: Not Enough Tiles (game 10)

**Engine:** Puzzle. **Mode:** Solo or team. **Time:** 13 minutes.
**Hidden concept:** quantity take-off and wastage (shown only at the reveal).
**Why it is needed:** It prevents ordering by bare area, or adding a blind 10%, and then running short or filling a skip.

## Story and rules shown to players
Six rooms in an old family house need new floors. The tiles are handmade, and the shop closes tonight.
1. Slide each row. Ends get cut, and a cut piece can finish another row if it fits.
2. Add spare tiles, because some will crack.
3. A tile costs 10 coins. If you run short, each extra one costs 30.

## Numbers
- Six rooms, three in each round. 5 or 6 rows of about 15 to 21 hand-widths. A tile is 6 long.
- A row is a cut piece, then whole tiles, then a cut piece. Only a factory edge may touch another tile, so one tile gives at most one left piece and one right piece.
- A tile costs 10. Running short costs 30 for each tile. Unused spares are not refunded.
- Round 1: 90 seconds a room, 6% of tiles crack. Round 2: 75 seconds, 14% crack, and every room has a pillar.
- Each room’s money is the price of the plain layout plus 60 coins.
- When time runs out, the order goes in as it stands.

## Fair scoring
The fewest tiles is exact: every way of sliding the rows is tried, stopping when the bare area is reached. The best number of spares gives the lowest average cost, using the binomial chance of cracks. Tests check that sliding saves at least 2 tiles in every room. Stars compare the average value of the order with the best, so unlucky cracks do not cost a star: 3 at 90%, 2 at 65%.

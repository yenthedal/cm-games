# Spec: Every Last Corner (game 45)

**Engine:** Map. **Mode:** Solo. **Time:** 13 minutes.
**Hidden concept:** scan planning, coverage and registration overlap (shown only at the reveal).
**Why it is needed:** It prevents finding holes in the data when the team is already home.

## Story and rules shown to players
The year is 1887. The museum wants every wall of four old forts, on glass.
1. Tap footprints to place your camera. It looks all around, but not far, not behind walls, and not along them.
2. Each wall piece seen earns 3 coins. Each photo costs 9.
3. You see the result only after the photos are developed. Going back costs 15.

## Numbers
- Four forts, two in each round, on a plan of 10 by 12 squares with 12 or 13 footprints.
- The camera sees 6.6 squares in every direction. Walls block it. Walls seen at a very flat angle do not count.
- A wall piece earns 3 coins, a photo costs 9, a second visit costs 15.
- **Twist, round 2:** photos count only if they join. Two photos join when they share 6 wall pieces. Threads show this. Only the biggest joined group is used.
- 80 seconds to plan in round 1, and 64 in round 2. A second visit has 40 or 32 seconds. When time runs out, the photos are taken as planned.

## Fair scoring
The best plan is exact: the game tries every set of up to 7 footprints. Tests check that always adding the spot with the biggest gain earns less in every fort, and that a photo from every footprint earns clearly less. Stars count the coins lost against the best: 3 for 26 or less in a round, 2 for 64 or less. The code carries the coins earned.

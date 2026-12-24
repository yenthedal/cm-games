# Spec: Rail Rider (game 6)

**Engine:** Arcade. **Mode:** Solo. **Time:** 13 minutes.
**Hidden concept:** line of balance (repetitive scheduling) (shown only at the reveal).
**Why it is needed:** It prevents paying fast crews to wait behind slow ones.

## Story and rules shown to players
Four trains, one track. Nobody can overtake.
1. Every line is a train. Slide it sideways to leave earlier or later, and choose its speed.
2. A train that comes too close to the one in front meets a red light: 5 coins, and time lost.
3. Each minute until the last train is home costs a coin. Faster trains burn more coal.

## Numbers
- Four mornings, two in each round. Four trains, 6 stations, always in the same order.
- A steady train needs 6, 9, 12 or 15 minutes for each station. Fast is 3 minutes less, and slow is 3 minutes more.
- Coal costs 4 to 8 for slow, 5 to 9 more for steady, and 16 to 24 more for fast.
- A train may enter a stretch so that it leaves it at least 6 minutes after the train in front. Otherwise it meets a red light: 5 coins and 3 extra minutes, on top of the waiting.
- **Twist, round 2:** cows. One or two trains lose 6 to 14 minutes at a station that is announced before the start.
- Cost = minutes until the last train is home + coal + red lights. Coins kept = 220 minus the cost, never below 0. 105 seconds in round 1, and 84 in round 2. A plan that nobody touched earns 0.

## Fair scoring
The best plan is exact among all plans without red lights: the game tries all 81 mixes of speeds with the earliest safe starts. In 30 game codes it costs about 146 in round 1. All trains fast cost about 211, all steady 177, all slow 167. In round 2, a plan that ignores the cows loses about 16. Stars count the cost above the best in a round: 3 for 14 or less, 2 for 40. The code carries the coins kept.

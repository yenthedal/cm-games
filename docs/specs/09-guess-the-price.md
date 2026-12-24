# Spec: Guess the Price (game 9)

**Engine:** Auction. **Mode:** Team, or solo. **Time:** 13 minutes.
**Hidden concept:** conceptual estimating, cost-capacity scaling, escalation and accuracy ranges (shown only at the reveal).
**Why it is needed:** It prevents early budgets made by simple multiplication, without a range and with old prices.

## Story and rules shown to players
Everybody at the fair knows the price. They only disagree about the number.
1. The red signs show what other things of the same kind cost, and how long ago.
2. Drag the net to today’s price. A tight net pays 100, a wide net only 50. Outside the net you get nothing.
3. All prices go up by 5 in every 100 each year.

## Numbers
- Ten stalls, five in each round. Each has 4 old sales with size, age and price.
- Fair price = base x size to the power 0.6 to 0.7. Prices rise 5 percent each year. Real prices wobble around the fair price: calm 2.5 percent, lively 7.5, dramatic 16.
- Nets: tight ±6 percent pays 100, medium ±14 pays 70, wide ±30 pays 50. Outside the net pays 0.
- **Twist, round 2:** the new thing is much bigger than every old one, and the old sales are 2 to 8 years old. A straight line through the last two signs worked before. Now it does not.
- 48 seconds for each stall in round 1, and 40 in round 2.

## Fair scoring
Stars do not count luck. The game knows how much the prices wobble, so it can say what each net earns on average, and compares that with the best net. The best nets earn about 375 coins in a round. An eye that is wrong by 5 percent loses about 82 of them, and by 10 percent about 162. “Price of one metre times the metres” loses about 292 and 272. Copying the nearest sign loses 292 and 364. Three stars for losing 130 or less, two for 240. The code carries the real coins.

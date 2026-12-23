# Spec: Hot Potato (game 17)

**Engine:** Cards. **Mode:** Team or solo. **Time:** 13 minutes.
**Hidden concept:** contract types and risk allocation (shown only at the reveal).
**Why it is needed:** It prevents pushing every risk down to the party who asks for the least money, who is often the one least able to survive it.

## Story and rules shown to players
You are building a palace. Every trouble arrives as a hot potato, and somebody must hold it.
1. Keep the potato, or pay a puppet’s fee to hold it.
2. If it bursts, the holder pays. If their purse is too small, they run away, and you pay the rest plus 6.
3. A puppet who knows that kind of trouble is burnt less often.

## Numbers
- Two palaces of 8 troubles, with 80 gold for each. Every trouble bursts 3 to 5 times in 6, and burns 8 to 18 gold.
- In the hands of the one who knows that kind of trouble, it bursts 1 time in 6.
- Purses: builder 15, digger 9, merchant 18. A fee is the loss they expect, limited by their purse, plus 1. Fees are spent at home and do not refill the purse.
- If a holder cannot pay, they leave for good. You pay the rest plus 6.
- **Twist, palace 2:** a helper who was burnt by a trouble they do not understand asks for 2 more from then on.
- 34 seconds for each trouble in round 1, and 26 in round 2. When time runs out, it stays with you.

## Fair scoring
The best choice is exact: it averages over every burst that could still come, including who might run away. Tests check that it pays at least 15% less than always taking the lowest fee, and than keeping everything. Stars count the average gold lost by the choices, not the luck: 3 for 4 or less in a round, 2 for 13 or less. The code carries the gold kept.

# Spec: One Bad Mango (game 39)

**Engine:** Cards. **Mode:** Solo or team. **Time:** 13 minutes.
**Hidden concept:** sampling and acceptance (shown only at the reveal).
**Why it is needed:** It prevents accepting a poor batch because of hand-picked samples, and rejecting a good one because of a single bad result.

## Story and rules shown to players
Your aunt owns the best mango stall in the city. Today you do the buying.
1. Tap mangoes to taste them. Each taste costs coins, and the mango is gone.
2. Then buy the crate or send it back. A good crate earns 40, a bad crate loses 60.
3. Even a good crate has a few sour ones.

## Numbers
- Two rounds of 8 crates, with 24 mangoes in each. At most 10 tastes for a crate.
- A good crate earns 40, and a bad one loses 60. Sending back costs nothing.
- **Round 1:** a taste costs 1 coin. In a good crate about 15% are sour, in a bad one about 45%.
- **Twist, round 2:** the bad crates look good on top (15% sour) and hide the sour ones underneath (60%). A taste costs 1 on top and 3 underneath.
- The label shows how many of the seller’s last 10 crates were good. It is true.
- 38 seconds a crate in round 1, and 32 in round 2. When time runs out, the aunt decides from what you tasted. If you tasted nothing, it goes back.

## Fair scoring
The best choice is exact: after each taste, the game works out the chance that the crate is good, and compares buying, sending back, and tasting again. It does not know what is in the crate. Stars count the average coins lost by the choices, not the luck: 3 for 12 or less in a round, 2 for 35 or less. Tests check that three habits earn at least 20% less: one sour and out, buying without tasting, and always tasting five from the top.

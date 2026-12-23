# Spec: Bid Battle (game 11)

**Engine:** Auction. **Mode:** teams, one device each, or solo. **Time:** 13 minutes.
**Hidden concept:** winner's curse and markup (shown only at the reveal).
**Why it is needed:** the lowest bidder is often the one who missed something. Winning feels good until the work begins.

## Story and rules shown to players
Every poster is a job. Builders shout a price, and the lowest price gets the work.
1. Chotu guesses what each job will cost. He can be too high or too low.
2. Stamp your price. If it is the lowest, you get that money and pay the real cost.
3. Finish two market days with as much money as you can.

## Numbers (lakh rupees)
- Purse at the start: 50. Day 1: 8 posters. Day 2: 6 posters. 27 seconds to bid on each, then up to 12 to see the result.
- The guess can be out by 15%, 30% or 45%. The poster says which. Most guesses land near the middle.
- Six rivals guess in the same way and add 12, 18, 22, 25, 28 or 36%. On a tie, the player wins.
- Day 1 starts with 2 or 3 rivals and careful guesses. From poster 5 there are 5 or 6 rivals and rougher guesses. **This is the twist:** a small extra that was safe before now wins only the bad jobs.
- Day 2 mixes both, and adds "Look again": 1 lakh, 3 times, makes the guess 3 times sharper.
- If time runs out, the price shown is used if the player touched it. Otherwise the poster is let past.

## Fair scoring
`wise()` plays each kind of auction 2,500 times and finds the extra that earns most on average. The careful builder uses it for every poster. Luck is large over 14 jobs, so each game code uses the first drawn market in which the careful builder earns at least 10 and 7 on the two days, and "guess plus 5%" loses at least 12 in total. Tested for codes 1 to 99. Every team with the same code gets the same posters, guesses and rivals.

Stars each day: 3 at 70% of the careful builder's gain, 2 for not losing money, 1 otherwise. The result code carries the final purse, which can be negative.

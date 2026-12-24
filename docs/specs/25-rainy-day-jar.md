# Spec: Rainy Day Jar (game 25)

**Engine:** Tycoon. **Mode:** Solo or team. **Time:** 13 minutes.
**Hidden concept:** contingency, contingency drawdown, risk exposure over time, cost of short-term borrowing (shown only at the reveal).
**Why it is needed:** It prevents spending the reserve because the first months were kind.

## Story and rules shown to players
You own a small pickle shop, a jar of coins, and a roof with holes. It is a lovely roof otherwise.
1. Fill pots with pickles: 10 coins each. The older they are at the end of the 8 weeks, the more they are worth.
2. Rain costs what is written on the cloud, and only the coins in the jar can pay for it.
3. If the jar is too empty, Aunt Sharada lends you the rest. She wants three coins back for each.

## Numbers
- 90 coins at the start, 10 more each week, 8 weeks.
- A pot costs 10. At the end it is worth 18 if filled in week 1, and 11 in week 8.
- Clouds: 2 to 5 chances in 10, cost 10 to 40. A missing coin costs 3.
- In round 1 the big clouds come early.
- **Twist, round 2:** the big clouds come late, and after a wet week the next cloud is 4 in 10 more likely.
- 28 seconds for a week.

## Fair scoring
The program goes backwards from the last week and calculates the best number of pots for every possible jar. Stars count what your choices lost on average against that, not the weather: 3 stars up to 5 in a year, 2 up to 20. In 40 game codes, an empty jar loses 83 in round 1 and 118 in round 2. Never filling a pot loses 53 and 30. Always keeping 30 loses 11 and 24. Covering only the next cloud loses 7 and 33. Playing year two like year one loses 16.

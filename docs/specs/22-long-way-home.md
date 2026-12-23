# Spec: Long Way Home (game 22)

**Engine:** Tycoon. **Mode:** Solo or team. **Time:** 13 minutes.
**Hidden concept:** long-lead procurement (shown only at the reveal).
**Why it is needed:** It prevents a finished building waiting for one machine that nobody ordered in time.

## Story and rules shown to players
It is 1932. You are building a grand house, one letter at a time.
1. Post one letter a week. Each stamp shows how long its thing travels, and the week it is needed.
2. Too early: it waits in the yard, for 1 coin a week.
3. Too late: everybody waits for it, for 4 coins a week.

## Numbers
- Two houses, 16 weeks and 8 things each. One letter a week, with 60 coins for each house.
- Bricks take 1 week. Trains take 2 to 4 weeks, with 1 week of luck. Ships take 6 to 10 weeks, with 2 weeks of luck.
- Waiting in the yard costs 1 coin a week. A missing thing costs 4 coins a week.
- **Twist, house 2:** a storm in week 3 or 4 adds 2 weeks to every ship ordered after it. In week 5 or 6, the family wants one thing 2 weeks sooner.
- 30 seconds a week in round 1, and 24 in round 2. When time runs out, no letter goes, and the next week is short. Coins cannot go below 0. Once every letter is posted, the weeks run by themselves.

## Fair scoring
The best plan is exact for what is known each week. It tries every order of letters and averages over the travel times. It does not know the news in advance. Tests check that ordering whatever is needed next costs more than twice as much. Stars count the average coins lost by the choices, not the luck: 3 for 5 or less, 2 for 16 or less. The code carries the coins saved.

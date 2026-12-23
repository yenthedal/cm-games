# Spec: Dig and Haul (game 31)

**Engine:** Tycoon. **Mode:** Solo or team. **Time:** 13 minutes.
**Hidden concept:** fleet balancing, queues and the bottleneck (shown only at the reveal).
**Why it is needed:** It prevents hiring more trucks when the real limit is somewhere else.

## Story and rules shown to players
A hill must move across town. You rent the trucks, and the trucks have opinions.
1. Every morning, choose how many trucks and which digger to rent.
2. The digger fills one truck at a time. Each load earns 10 coins. A truck costs 35 a day.
3. Watch the day, then choose better.

## Numbers
- Two rounds of 6 days. A day has 240 minutes, played in about 6 seconds.
- A load earns 10 coins. A truck costs 35 a day. The small digger costs 40 and fills a truck in 6 minutes. The big one costs 110 and takes 3.
- A round trip = filling + road out + 2 minutes to tip + road back. The road is 5 to 20 minutes each way. There are 20 to 70 loads to move each day.
- **Twist, round 2:** a bridge in the middle takes one truck at a time, for 2 to 4 minutes, in both directions.
- 45 seconds to decide in round 1, and 36 in round 2. When time runs out, the day starts with the present choice.

## Fair scoring
The best fleet is exact: the game plays each day for all 18 choices. Nothing is random during the day. Tests check that nine trucks with the big digger earn at least 25% less, and that the usual rule “enough trucks so the digger never waits” earns at least 10% less when there is a bridge. Stars count the coins lost against the best: 3 for 60 or less in a round, 2 for 190 or less. The code carries the coins earned.

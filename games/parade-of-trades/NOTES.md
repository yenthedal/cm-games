# Parade of Trades (game 27)

Draft: not tested with players.

**Source:** this game is based on the Parade of Trades (also called the Parade Game), a well-known lean construction exercise described by Iris D. Tommelein, David R. Riley and Greg A. Howell ("Parade Game: Impact of Work Flow Variability on Trade Performance", Journal of Construction Engineering and Management, 1999). The original has no cards, points or power cuts. Those are added here. Please check the reference before printing it.

## How it works
- Five shops in round 1 (14 days, 5 minutes) and six in round 2 (12 days, 4 minutes). Each day the team plays one card, then all shops roll at once.
- A shop passes on the smaller of two numbers: what it rolled, and what was waiting that morning. The difference is wasted for good.
- Plain, calm and wild dice all average 3.5. Only the wobble differs.
- A finished house is 3 points. Each house still waiting at the end costs 1, so a tray can be too full.
- **The patient builder** does not know the dice. Each day it imagines the rest of the round 40 times for each card and plays the best on average. It is a strong plan, not a proven maximum.
- Stars: 3 at 80% of the patient builder's points, 2 at 50%, 1 otherwise. The code carries both rounds added together.

## Why it is needed
**Concept: variability and buffers.** Work that swings between fast and slow finishes later than steady work with the same average, because a bad day is passed on and a good day is lost. The mistake it prevents is pushing one crew to go faster when the next crew has nothing to start on.

## How to run it
| Minute | What to do |
|---|---|
| 0 to 1 | One device per team, same game code. Give each player a shop to look after. |
| 1 to 6 | Street 1. Players speak for their own shop when choosing the card. |
| 6 to 10 | Street 2: one more shop, and earlier power cuts. |
| 10 to 13 | Reveal. Compare "No cards, same dice" with "every dice a calm 3 or 4". |

"Host: skip" (tap twice) jumps to the reveal at any time. If the timer ends, the remaining days roll by themselves.

**Questions**
1. Which shop looked slow, and was it really that shop's fault?
2. When did a full tray help, and when was it too full?
3. What makes one crew's week so different from the next on your site?

**Common wrong ideas**
- "The last shop is the slow one." It usually waits for everybody else.
- "The average is what matters." All the dice have the same average.
- "Fill every tray to be safe." Half-done houses cost money and space.

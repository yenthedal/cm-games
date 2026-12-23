# Bid Battle (game 11)

Draft: not tested with players.

## How it works
- 14 jobs over two days (5 and 4 minutes). For each one, Chotu gives a guess of the cost and says how far out he could be.
- Players stamp a price or let it pass. The lowest price wins, is paid that price, and pays the real cost. Money is in lakh rupees, starting from 50.
- Up to six rivals bid. They guess with the same kind of error, then add between 12% and 36%.
- On day 2, "Look again" costs 1 lakh and makes the guess three times sharper. It can be used three times.
- **The careful builder:** for each kind of poster, the code plays 2,500 auctions and finds the extra that earns most on average. It also looks again where that helps most. It does not know the real cost, so a lucky team can beat it.
- **An honest note on luck:** 14 jobs is a short career. The game code skips markets where luck would reward careless bidding, so careful bidding always beats "guess plus 5%" here. In real life that is true only over many bids.
- Stars each day: 3 at 70% of the careful builder's gain, 2 for not losing money, 1 otherwise. The code carries the final purse.

## Why it is needed
**Concept: markup and the winner's curse.** With many bidders, the lowest price usually comes from the lowest guess, and the lowest guess is usually too low. The mistake it prevents is chasing a crowded tender with the usual margin and a hurried estimate.

## How to run it
| Minute | What to do |
|---|---|
| 0 to 1 | One device per team, same game code. Read the three rules aloud. |
| 1 to 6 | Day 1. At poster 5 the crowd grows. Say nothing. |
| 6 to 10 | Day 2, with "Look again". |
| 10 to 13 | Reveal. Point at the circles: how many sit left of the dotted line? |

"Host: skip" (tap twice) jumps to the reveal at any time.

**Questions**
1. What did you add to the guess on a crowded day, and why?
2. Which job were you glad to lose?
3. What should you check when your price is far below the others?

**Common wrong ideas**
- "Winning more jobs means earning more." The team with most posters is often the poorest.
- "More rivals, so I must go lower." With rough guesses, more rivals means going higher or walking away.
- "Letting it pass is wasting a turn." It is often the best move on a wild guess.

# Any Minute Now (game 35, "Hazard Hunt" in the catalogue)

Draft: not tested with players.

## How it works
- One large drawing has 19 places that can be fine or about to go wrong. The game code picks 9 for each round: 3 easy, 3 medium and 3 quiet ones. At least 6 of round 2's places were fine in round 1.
- A right circle earns 10 points. A wrong one costs 5, and the score never drops below 0. The pen has ink for 15 circles.
- Missed places go wrong one by one, easy ones first. Round 1: at 100 seconds, then every 25. Round 2: at 72 seconds, then every 21.
- On a laptop, a magnifier follows the mouse. On a phone, players drag the drawing. Arrow keys and Enter also work.
- **Fair scoring:** a perfect game is 90 points a round and 180 in total, and the result code carries the total. Stars: 3 at 70, 2 at 45, 1 otherwise.
- `data.js` holds the words and difficulty. `building.js` holds the drawing and the position of each place.

## Why it is needed
**Concept: hazard identification.** People notice what is high, loud or messy, and walk past what is quiet. The mistake it prevents is a site walk that checks the crane but misses the blocked exit, the covered hole and the soil heaped beside a trench.

Several drawings look bad but are fine: a sleeping man, a messy painter, a cat. Mess and danger are not the same.

## How to run it
| Minute | What to do |
|---|---|
| 0 to 1 | One device per team, same game code. Read the three rules aloud. |
| 1 to 6 | Round 1. Suggest that one person holds the pen and the others search a floor each. |
| 6 to 10 | Round 2: next morning, new trouble. |
| 10 to 13 | Reveal. Compare which kind each team missed most. |

"Host: skip" (tap twice) jumps to the reveal at any time.

**Questions**
1. Which kind did your team miss most, and why?
2. What did you circle that was only messy?
3. What would you look for first on your next site walk?

**Common wrong ideas**
- "If it looks tidy, it is safe." The nice rug covers a hole.
- "Danger is about one thing." It is often two things together, such as a ladder and a door.
- "We fixed it yesterday." Round 2 shows how fast a site changes.

The accidents are comic so that the game stays light. Tell players that the real versions of these are among the most serious on site.

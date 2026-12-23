# Good morning

23 games are built and pushed to the `overnight` branch: the first 8, then the 15 you asked for. Every one is a **draft: not tested with players**.

**Run it:** in the repo folder, run `python -m http.server`, then open `http://localhost:8000`. Rule tests: `node --test`.

| First 8 | Hidden concept | Next 15 | Hidden concept |
|---|---|---|---|
| 4 Opening Night | crashing | 3 Lazy Genius | float |
| 2 Domino City | critical path | 5 Kitchen Rush | resource levelling |
| 51 Treasure Below | look before digging | 10 Not Enough Tiles | quantity take-off |
| 35 Any Minute Now | hazard spotting | 12 Broke Billionaire | cash flow |
| 30 Concrete Clock | pour planning | 14 Walk Away | sunk cost |
| 11 Bid Battle | winner's curse | 17 Hot Potato | risk allocation |
| 27 Parade of Trades | variability, buffers | 22 Long Way Home | long-lead items |
| 59 Five Owners | utility coordination | 24 Storm Shield | risk ranking |
| | | 28 Tiny City Yard | site layout |
| | | 31 Dig and Haul | fleet balance |
| | | 39 One Bad Mango | acceptance sampling |
| | | 45 Every Last Corner | scan planning |
| | | 49 Less Smoke, Please | embodied carbon |
| | | 53 Ghost Lines | ground penetrating radar |
| | | 57 Peek Hole | test holes |

I chose the 15 to touch every topic. Four of them were renamed because the old name gave the concept away (see PROGRESS.md).

## What was checked
A script played every game to the end in Chromium at phone, laptop and projector size, with no page errors. Rules and best paths have tests.

## Weak or untested
- No real players, no real phone, and I could not listen to the sound. Fun, difficulty and the 13 minutes are my estimates.
- "Best" is a strong plan, not a proven maximum, in Treasure Below, Concrete Clock, Bid Battle and Parade of Trades.
- Smoke, price and strength numbers in the new games are invented. Only their order is meant to be realistic.
- On a phone, Peek Hole and Every Last Corner have the most to read and tap. Dig and Haul's truck buttons are 38 px wide (− and + are 44 px).

## Check first
1. Play Ghost Lines and Peek Hole yourself: you can judge their echoes and test holes better than I can.
2. Check the site stories and concept sentences in the reveals. I wrote them without a source.
3. Read "Choices" in PROGRESS.md. If you are happy, merge `overnight`. I did not open a pull request.

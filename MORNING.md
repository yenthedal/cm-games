# Good morning

33 games are built and pushed to the `overnight` branch: the first 8, then 15, then 10 more. Every one is a **draft: not tested with players**.

**Run it:** in the repo folder, run `python -m http.server`, then open `http://localhost:8000`. Rule tests: `node --test`.

**First 8** (hidden concept): Opening Night (crashing), Domino City (critical path), Treasure Below (look before digging), Any Minute Now (hazard spotting), Concrete Clock (pour planning), Bid Battle (winner's curse), Parade of Trades (variability), Five Owners (utility coordination).

**Next 15:** Lazy Genius (float), Kitchen Rush (levelling), Not Enough Tiles (take-off), Broke Billionaire (cash flow), Walk Away (sunk cost), Hot Potato (risk allocation), Long Way Home (long-lead items), Storm Shield (risk ranking), Tiny City Yard (site layout), Dig and Haul (fleet balance), One Bad Mango (sampling), Every Last Corner (scan planning), Less Smoke, Please (embodied carbon), Ghost Lines (ground radar), Peek Hole (test holes).

| Last 10 | Hidden concept | | Hidden concept |
|---|---|---|---|
| 1 Wedding in 10 Days | dependencies and lag | 26 Butterfly | cascading risk |
| 6 Rail Rider | line of balance | 29 Crane Master | crane position, lift order |
| 7 Lucky Dates | three-point estimates | 38 Pass or Break | rework, hold points |
| 15 Time Machine Money | present value | 52 Tool Shop | limits of detection methods |
| 16 Rescue the Project | earned value | 56 Colour Code | utility marking |

You gave no list for the last 25, so I chose games that cover different ideas (see PROGRESS.md).

## What was checked
A script played every game to the end in Chromium at phone, laptop and projector size, with no page errors. Rules and best paths have tests.

## Weak or untested
- No real players, no real phone, and I could not listen to the sound. Fun, difficulty and the 13 minutes are my estimates.
- "Best" is a strong plan, not a proven maximum, in Treasure Below, Concrete Clock, Bid Battle, Parade of Trades and Colour Code.
- Smoke, price, soil, tool and strength numbers are invented. Only their order is meant to be realistic.
- Most reading on a phone: Peek Hole, Every Last Corner, Tool Shop. Dig and Haul's truck buttons are 38 px wide.
- Colour Code needs quick fingers. A script with perfect aim is no proof that people can keep up.

## Check first
1. Play Ghost Lines, Tool Shop and Colour Code yourself: you can judge the survey details better than I can. Colour Code uses the American (APWA) colours.
2. Check the site stories and concept sentences in the reveals. I wrote them without a source.
3. Read "Choices" in PROGRESS.md. If you are happy, merge `overnight`. I did not open a pull request.

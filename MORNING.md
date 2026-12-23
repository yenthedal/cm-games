# Good morning

All 8 games are built and pushed to the `overnight` branch. Every one is a **draft: not tested with players**.

## Run it
In the repo folder, run `python -m http.server`, then open `http://localhost:8000`. Run the rule tests with `node --test`.

## What is ready
| Game | Looks like | Hidden concept |
|---|---|---|
| 4 Opening Night | painted café poster | critical path and crashing |
| 2 Domino City | wind-up tin toys | cascading failure |
| 51 Treasure Below | modelled clay | looking before digging |
| 35 Any Minute Now (was Hazard Hunt) | pen-and-ink cutaway | hazard spotting |
| 30 Concrete Clock | pixel art at dawn | concrete pour planning |
| 11 Bid Battle | block-print posters | winner's curse, markup |
| 27 Parade of Trades | wooden board game | variability, buffers |
| 59 Five Owners, One Road | city train map | utility coordination |

Also: the hub, the scoreboard, a spec and NOTES.md for each game, and screenshots in `docs/screenshots/`.

## What was checked
A script played each game to the end in Chromium at phone, laptop and projector size, with no page errors. Rules and best paths have tests.

## Weak or untested
- No real players, and no real phone. Fun, difficulty and the 13 minutes are my estimates.
- I could not listen to the sounds. They may be too loud, thin or annoying.
- In four games, "best" means a strong plan and not a proven maximum: Treasure Below, Concrete Clock, Bid Battle, Parade of Trades.
- Bid Battle skips game codes' unlucky markets, so that care always pays. NOTES.md says so.
- Five Owners is harsh when players and the game's owners do not trust each other. Try it with 3 to 5 people.
- Any Minute Now has thin sketch lettering that may be hard to read from the back row.

## Check first
1. Play Five Owners with real people, and Concrete Clock on your own phone with the sound on.
2. Check the site stories and the concept sentence in each reveal. I wrote them without a source.
3. Check the Parade of Trades reference in its NOTES.md before you print it.
4. Read "Choices" in PROGRESS.md. If you are happy, merge `overnight`. I did not open a pull request.

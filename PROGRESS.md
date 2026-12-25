# Progress

Read this first in every session. Work happens on the `overnight` branch.

## Order
- [x] Setup: branch, files moved, shared code (seeded events, timer, codes, sound, celebration)
- [x] 4 Opening Night (with hub, scoreboard, README, CREDITS)
- [x] 2 Domino City
- [x] 51 Treasure Below
- [x] 35 Hazard Hunt, now "Any Minute Now"
- [x] 30 Concrete Clock
- [x] 11 Bid Battle
- [x] 27 Parade of Trades
- [x] 59 Five Owners, One Road
- [x] MORNING.md

## Second batch (15 games, asked for on 24 December)
GAMES.md gives no order for these, so they are a mix that touches every topic. They stay on the `overnight` branch.
- [x] 3 Lazy Genius
- [x] 5 Kitchen Rush
- [x] 10 Tile Tetris, now "Not Enough Tiles"
- [x] 12 Broke Billionaire
- [x] 14 Walk Away
- [x] 17 Hot Potato
- [x] 22 Long Way Home
- [x] 24 Storm Shield
- [x] 28 Tiny City Yard
- [x] 31 Dig and Haul
- [x] 39 One Bad Mango
- [x] 45 Every Last Corner (was Scan Master)
- [x] 49 Less Smoke, Please (was Carbon Diet)
- [x] 53 Ghost Lines
- [x] 57 Peek Hole

## Third batch (10 games, asked for on 24 December)
My choice, to cover ideas the first 23 do not. Same branch, same steps.
- [x] 1 Wedding in 10 Days
- [x] 6 Rail Rider
- [x] 7 Lucky Dates
- [x] 15 Time Machine Money
- [x] 16 Rescue the Project
- [x] 26 Butterfly
- [x] 29 Crane Master
- [x] 38 Pass or Break
- [x] 52 Tool Shop
- [x] 56 Colour Code

## Fourth batch (10 games, asked for on 24 December)
My choice again. Game 60 waits, because it needs the owner's own framework (8 events, 5 tiers).
- [x] 8 Monsoon Race (Warli wall painting)
- [x] 9 Guess the Price (fairground bulbs)
- [x] 19 Fine Print, now "Three Wishes" (a genie's contract, miniature painting)
- [x] 33 Promise Keeper (fridge door with magnets)
- [x] 36 Stop the Fall (silent film)
- [x] 40 Permit Please, now "Grandma Says No" (knitted visitors)
- [x] 41 Clash Hunt, now "Elbow Room" (neon tubes)
- [x] 50 Build to Last, now "Cheap Today" (1950s house brochure)
- [x] 54 How Sure Are You? (playing cards on green cloth)
- [x] 58 Thread the Pipe (old phone screen)

Choices in this batch:
- Four titles gave the concept away, so they were changed (see the list).
- Monsoon Race borrows the look of Warli wall painting. Its notes name the source.
- Stop the Fall counts falls in coins. The reveal says clearly that a real life has no price.
- How Sure Are You? gives stars for good decisions, not for lucky cards.
- Cheap Today leaves out discounting. The reveal says so.

## Fifth batch (the last 16, asked for on 24 December)
"Build the rest." The owner tests in parallel, so each game is pushed when it is finished. Game 60 still waits for the owner's framework.
- [x] 13 Rent or Own, as "Rent an Elephant" (block print on cloth)
- [x] 18 Claim Court, as "Not My Fault" (newspaper front page)
- [x] 20 Pick Your Partner (trapeze, constructivist circus poster)
- [x] 21 Just One More Thing (wax crayon on sugar paper)
- [x] 23 Risk Auction, as "Here Be Monsters" (old sea chart)
- [x] 25 Rainy Day Jar (watercolour, pickle jars)
- [x] 32 Pull or Push, as "Ant Traffic" (ant nest in terracotta soil)
- [x] 34 Lego Tower, as "Some Assembly Required" (flat-pack manual; "Lego" is a trade mark)
- [x] 37 Near Miss, as "Nearly" (pulp mystery cover)
- [x] 42 Build It Backwards (video tape)
- [x] 43 Wrong Version (sheet music)
- [x] 44 Whisper Model, as "Pass It On" (telegram forms)
- [x] 46 Spot the Lag, as "Almost Ready" (rangoli in a courtyard)
- [x] 47 Secret Agendas (1960s spy film titles)
- [x] 48 Crew Chemistry (school science chart)
- [x] 55 Old Map, New City (tracing paper and coloured pencil)

## Steps for each game
spec, rules and tests, scene, play, sound, reveal, code, notes, hub, 3-size check, screenshot

## Now
- [x] 60 City Memory (a slide show in a dark room). The owner gave the 8 events and 5 tiers. The request said number 49, but 49 is Less Smoke, Please, so it keeps its number 60. One round of about a minute, so `shared/flow.js` got an optional `rounds` (default 2, other games unchanged). Points to check are in its NOTES.md.

All 60 games are built. The owner tried several and is happy with them, so the "Draft" labels were removed. Changes come later, when asked.

Browser check for any game: `node tools/shots.mjs <game> <outdir>` runs `tools/play/<game>.mjs` at 3 sizes.

## Problems
None yet.

## Choices made while you slept
- The style test page and its approval were skipped for tonight, as told.
- Fonts come from Google Fonts (open licence), cut down to the characters used, and saved in each game.
- A small `package.json` was added so `node --test` can read the modules. Nothing needs installing.
- `shared/shell.js` (screens, storage, host skip) and `shared/games.js` (game list) were added to the planned files.
- Each game shows a readable code such as `04-CHAI-1-226-K`.
- Domino City scores coins kept against a crow who always hits the worst unguarded toy. Exact scoring, checked against every guard set.
- Treasure Below has no exact best path, because players act on partial clues. Stars compare with a "careful neighbour" that plays with the same clues.
- `tools/art/clay.py` makes the clay pictures. The finished pictures are saved, so nobody has to run it.
- "Hazard Hunt" became "Any Minute Now", because GAMES.md says to change names that give the concept away. Its accidents are comic and nobody is badly hurt.
- Concrete Clock's "best" is a planner that knows the surprises, not a proven maximum. The notes say so.
- Bid Battle skips markets where luck would reward careless bidding. This is said openly in its notes.
- Parade of Trades credits Tommelein, Riley and Howell in the game, its notes and CREDITS.md. Cards, points and power cuts are new.
- Five Owners can be played by 1 to 5 people. The game plays the missing owners, and they copy how open the players were.
- `shared/flow.js` runs the order of screens for the second batch. The first 8 games keep their own copy of that code, because they already work.
- `GAME=<slug> node tools/shots.mjs idle <outdir>` checks that a game ends in time when nobody touches it, and that the host can skip.
- Renamed because the old name gave the concept away: Tile Tetris, Cube Lottery (now "One Bad Mango"), Scan Master, Carbon Diet.
- In the second batch, stars count how good each choice was on average, not luck. The scoreboard code carries the coins or points.
- Smoke, price, soil and strength numbers in the second batch are invented for play. The notes say so where it matters.
- Hub: the pavement now runs under all shops, and the three "underground" topics were merged into one.
- Third batch: Tool Shop always needs its famous cart on the first page and never on the first two rainy pages, so every game code has the same twist.
- Colour Code uses the widely used American (APWA) colours and says in the reveal that local codes can differ. Its play script moves the clock by hand.
- Later batches, renamed because the old name gave the concept away: Clash Hunt (Elbow Room), Build to Last (Cheap Today), Rent or Own (Rent an Elephant), Claim Court (Not My Fault), Risk Auction (Here Be Monsters), Pull or Push (Ant Traffic), Lego Tower (Some Assembly Required, also a brand name), Near Miss (Nearly), Whisper Model (Pass It On), Spot the Lag (Almost Ready).
- Games marked "T" in GAMES.md can also be played alone. The game plays the missing people.
- Crew Chemistry and Old Map, New City judge a choice by what it earns on average, so luck does not cost stars.

## Guidance and learning (added after the first play-test)
- `shared/learn.js` and `shared/learn.css` work in every game. Words are in `games/<name>/learn.js`: goal, pointers for the guided start, 3 decisions, one rule for the site. In the file the first answer is always the right one; the screen mixes them.
- **Guided start:** when round 1 opens, the game points at its own parts, one by one. The clock is stopped. It can be skipped.
- **Help button:** always visible. It stops the clock, repeats the rules, and can show the guided start again. "Host: skip" is now inside Help.
- **Ending in 6 pages:** how you did and where it cost most, what it is called and why, three decisions, then the real site, one rule and the score code. Next stays closed until the right answer is found. A host can open all pages at once in Help.
- The decisions do not change the score or the code.
- A new game needs its own `learn.js`; `shared/learn.test.js` checks it. Browser check: `node tools/tour.mjs <outdir> <game>`.


# Progress

Read this first in every session. Work happens on the `overnight` branch.

## Order
- [x] Setup: branch, files moved, shared code (seeded events, timer, codes, sound, celebration)
- [x] 4 Opening Night (with hub, scoreboard, README, CREDITS)
- [x] 2 Domino City
- [ ] 51 Treasure Below
- [ ] 35 Hazard Hunt (renamed, see choices)
- [ ] 30 Concrete Clock
- [ ] 11 Bid Battle
- [ ] 27 Parade of Trades
- [ ] 59 Five Owners, One Road
- [ ] MORNING.md

## Steps for each game
spec, rules and tests, scene, play, sound, reveal, code, notes, hub, 3-size check, screenshot

## Now
Treasure Below: spec, rules, clay pictures.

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

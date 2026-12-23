# CM Games: project rules

A collection of about 60 short browser games that teach construction management (CM) and subsurface utility engineering (SUE). Players should feel they are only playing. The concept is named at the very end.

Read PROGRESS.md at the start of every session.
Before visual work, read docs/ART.md and only the current game's row.

Read this file first. For the game being built, read only its spec in `docs/specs/`. Open `GAMES.md` only when choosing or renaming a game.

## Who plays, and where
- B.Tech and M.Tech students, practising engineers, and visitors at events
- Phone (360 px wide and up), laptop, and projector (readable from the back row)
- Solo, or teams of 3 to 5 sharing one device

## Time limit (hard rule)
Every game ends within 20 minutes, including joining and the reveal. Design for 10 to 15.

| Part | Minutes |
|---|---|
| Start and rules | 1 |
| Round 1 | 5 |
| Round 2, with new surprises | 4 |
| Reveal and discussion | 3 |
| **Total** | **13** |

- Rules fit on one screen, with at most 3 short sentences. Teach the rest during play.
- Each round has a visible timer. When it ends, the current choices are locked and play continues.
- No waiting longer than 30 seconds for another player or team.
- The facilitator can skip to the reveal at any time.

## Learning without noticing
1. **Play:** no technical terms in the title, rules, buttons or feedback.
2. **Twist:** the obvious strategy stops working partway through.
3. **Replay:** a second round with different surprises, so players can use what they noticed.
4. **Reveal:** show the player's choices beside the best path, name the concept in one sentence, and give one real site example.

Never skip the reveal. It is what connects the game to real projects.

## Technical rules
- Plain HTML, CSS and JavaScript modules. No build step, no paid tools, no login, no tracking.
- Must work on GitHub Pages and offline through a simple local server (`python -m http.server`). Keep all assets in the repo and load nothing from a CDN.
- Use relative links, because GitHub Pages serves the site from a subfolder.
- Keep game rules in `logic.js` as pure functions with no screen code, and test them with `node --test`.
- Keep numbers, story text and surprises in `data.js`, so a game can be rebalanced without touching code.
- Random events come from a seeded generator. The same game code gives every team the same events.
- Touch and mouse both work. Tap targets are at least 44 px. Never rely on colour alone.
- Wrap browser storage in try/catch. A game must work without it.
- Sound is on after the player's first tap (browsers block it before that), with a mute button always visible. The projector leaderboard has its own mute button.

## Look, sound and celebration
Every game should feel alive, like a good casual mobile game.

- **Touch response:** every tap gets an instant visual reaction, such as a press, bounce or snap. Objects move with weight and easing, and never just jump.
- **Living scene:** the game world changes with the player's choices. Show the result in the scene as well as in numbers.
- **Surprises:** give each one a short animated moment of up to 2 seconds, with its own sound.
- **Winning:** confetti, a rising score count, stars landing one by one, and a short cheer. Bigger results get bigger celebrations.
- **Losing:** funny and kind, never embarrassing. Always invite another try.
- **Leaderboard:** count up from last place to first, with a drum roll and a winner's podium.
- **Phone vibration:** a light buzz on key moments, where the device supports it.

Limits:
- Tapping skips any animation. No animation blocks play for more than 2 seconds, and the final celebration lasts up to 5.
- Animations must not give away the best choice or the concept before the reveal.
- Respect the device's "reduce motion" setting. Avoid fast flashing.
- Sound never carries information that is not also on screen.
- Keep it smooth on a mid-range Android phone. Animate with CSS transforms, canvas or SVG.
- Make sounds in code with the Web Audio API, or use CC0 files saved in the repo and listed in `CREDITS.md`. Do not use music or sounds from films, songs or other games.

## Folder structure
```
index.html              hub: game cards, filters for solo/team and topic
shared/                 theme.css (only resets and accessibility rules; each game has its own style.css), timer.js, random.js, result-code.js, reveal.js, sound.js, celebrate.js
engines/                puzzle, arcade, tycoon, auction, cards, detective, roles, map
games/<game-name>/      index.html, style.css, data.js, logic.js, logic.test.js, NOTES.md
leaderboard/            projector page where result codes are entered
docs/specs/             one spec per game
```
Move code into `shared/` or `engines/` only when a second game needs it.

## Team results
There is no server. At the end, each device shows a short result code. The facilitator types it into the leaderboard page. The code carries the game, team name, seed and score, plus a check character to catch typing mistakes. It is not cheat-proof, and that is acceptable.

## Every game needs a NOTES.md
- **How it works:** rules, numbers and how the best path is calculated
- **Why it is needed:** the concept, and the site mistake it helps prevent
- **How to run it:** minute-by-minute plan, 3 discussion questions, common wrong ideas

## Done means
- [ ] Rules tested, including every expected value in the spec
- [ ] Played start to finish at 360 px, laptop and projector size
- [ ] Finishes within the time limit
- [ ] No technical term appears before the reveal
- [ ] Animations, sound, mute and "reduce motion" all checked
- [ ] NOTES.md written, and the game added to the hub

## Working style
- Build one game at a time. Do not start the next without being asked.
- Do not change the numbers in a spec. If something seems wrong, say so and ask.
- Keep replies short and do not print whole files back.

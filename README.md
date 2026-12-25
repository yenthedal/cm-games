# CM Games

Short browser games about running building projects, for students, engineers and event visitors. Each takes 10 to 15 minutes. Players just play, and the idea behind the game is named at the end.

**Status: drafts, not yet tested with players.**

## Run it
From this folder:

```bash
python -m http.server
```

Open `http://localhost:8000`. It also works on GitHub Pages, with no build step and no internet needed after loading. Opening the files directly will not work, because browsers block modules that way.

## Use it in class
1. Open the street (`index.html`) and pick a game. Teams of 3 to 5 can share one phone or laptop.
2. At the end, each device shows a result code.
3. Open the scoreboard on the projector, type in the codes, then press "Drum roll, please".

Each game has a `NOTES.md` with the rules, the plan for the session and discussion questions.

## For developers
| Command | What it does |
|---|---|
| `node --test` | Tests all rules (Node 22 or newer, nothing to install) |
| `node tools/shots.mjs opening-night out` | Plays a game in a real browser at 3 sizes and saves pictures (needs Playwright) |

Rules live in `logic.js`, numbers and words in `data.js`. Read `CLAUDE.md` first, then `PROGRESS.md`.

## Licence
© 2026 Vignesh. **For learning purposes only.**

[CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/): you may share these games with credit to Vignesh, not for money, and not in a changed version. The full text is in `LICENSE.txt`. The fonts keep their own open licence, see `CREDITS.md`.

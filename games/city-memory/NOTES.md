# City Memory (game 60)

Draft: not tested with players.

## How it works
One street, one pipe, eight stops of 6 seconds. At each stop the player records with one or more tools, or skips. 8 effort points must last for the whole street.

**The eight events** (exact name, and the plain name used in play)

| Event | Plain name | Tools at this event | Effort (game values) |
|---|---|---|---|
| E1 Records review | Old drawings | T1 | 1 |
| E2 Reconnaissance | Site walk | T2, T3 | 1, 3 |
| E3 Non-intrusive investigation | Scan the ground | T4 | 4 |
| E4 Intrusive verification | Small test pit | T5 | 6 |
| E5 Open-cut installation | Open trench | T2, T3, T5 | 1, 1, 3 |
| E6 Trenchless installation | Drill under the road | T4 (save the drilled path) | 2, or 4 to find the pipe first |
| E7 Maintenance and repair | Emergency repair | T2, T3, T5 | 1, 1, 3 |
| E8 Decommissioning | Pipe retired | T1 (mark as abandoned, keep its position) **TO CHECK** | 1 |

Events are not a fixed sequence. They can repeat, be skipped or happen in any order. This street uses E5, E7, E1, E2, E3, E4, E6, E8.

**The five technology tiers, and what each tells you** (0 = little, 3 = strong; simplified game values)

| Tier | Examples | Position | Material | Function | Condition |
|---|---|---|---|---|---|
| T1 Records / digital | drawings, GIS, staff memory | 1 | 2 | 2 | 0 |
| T2 Optical / visual | photos, 360 images, open manholes | 1 | 2 | 1 | 2 |
| T3 Geospatial survey | GNSS, total station, LiDAR | 3 | 0 | 0 | 0 |
| T4 Geophysical / NDT | GPR, electromagnetic locating | 2 | 1 | 1 | 1 |
| T5 Intrusive / direct | test pit, hand measurement of an exposed pipe | 3 | 3 | 3 | 3 |

This is not a ladder. Each tier is good at different things.

**What happens to the memory** (game values)
- The best level of each aspect counts. Two tools can fill each other's gaps.
- E7: before the repair, each missing level of position and material costs 2 coins. The repair changes the pipe: old position and material drop to 1 at most, condition to 0.
- Condition loses one level for every 4 stops since somebody looked.
- E6: if position is under 2, the drill hits the pipe 1 time in 2, for 12 coins. The game code decides. Finding the pipe first costs 4 effort.
- At the end: 2 coins for each level known, 1 for each effort point left, 5 for a saved drilled path, 5 for the mark at E8 if the position is known.

**Best path:** the code tests all 1,165 plans that can be paid. The best earns **30 coins**: T2 + T3 at E5, T5 at E7, T4 at E6, T1 at E8, and nothing at E1, E2, E3 and E4. The next best earns 28. Without E5 at most 22, without E7 at most 23. Skipping everything: -10 on average. Recording everything until the effort is gone: 18.

## TO CHECK
- **E8, T1:** mark as abandoned and keep its position. Is this the right action and the right tier?
- **E2, T3:** a survey of a closed street sees covers, not the pipe. The game still gives position 3, as in the table.
- **E6, T4:** "save the drilled path" is kept as a separate new line. It does not improve what is known about the old pipe.
- **All effort points, coins, the 1 in 2 risk and the fading speed** are game values, chosen for play. Nothing comes from the research.
- **E7:** the game assumes that a repair makes old position and material records weak.

## Why it is needed
**Concept: event-based data capture.** It prevents a street that is opened again and again, while nobody knows more than before.

## How to run it
| Minute | What to do |
|---|---|
| 0 to 1 | Read the rules. The guided start shows the parts of the screen. |
| 1 to 2 | Play. A stop lasts 6 seconds, so decide quickly. |
| 2 to 5 | Last pages: your plan beside the best plan, the three decisions. |
| 5 to 6 | Talk. Then play again with another plan. |

"Host: skip" is inside Help. Tap it twice to jump to the last pages.

**Questions**
1. At which stop did you save effort, and what did it cost later?
2. Which two tools fill each other's gaps best, and why?
3. When was the ground last open on your project, and who wrote it down?

**Common wrong ideas**
- "We measured it on the first day, so we know it." The repair changed it.
- "The most direct tool is always best." In the first trench two cheap tools together are the better buy.
- "We can look for it later." You can, for a much higher price.

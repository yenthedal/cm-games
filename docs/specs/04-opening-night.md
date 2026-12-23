# Spec: Opening Night (game 4)

**Engine:** Tycoon. **Mode:** solo, or a team of 3 to 5 on one device. **Time:** 13 minutes.
**Hidden concept:** crashing a schedule (shown only at the reveal).
**Why it is needed:** when a project runs late, a common reaction is to speed up everything, or whatever is cheapest. Both waste money if the work is not on the chain that controls the finish.

## Story
"You are opening a café. Every day before opening costs you rent. Open by day 12, or pay extra."

## Rules shown to players
1. Pay to make jobs faster.
2. Every day costs money, and opening late costs more.
3. Surprises will come. Spend the least in total.

## Jobs
Money is in thousands of rupees. Codes are for the code only, and players see the names.

| Code | Job | Days | Can save up to | Cost per day saved | Starts after |
|---|---|---|---|---|---|
| A | Clear the old shop | 3 | 1 | 4 | none |
| B | New wiring | 4 | 2 | 6 | A |
| C | Build the kitchen | 6 | 2 | 9 | A |
| D | Furniture delivery | 8 | 3 | 5 | none |
| E | Paint the walls | 4 | 2 | 3 | B |
| F | Hire and train staff | 6 | 2 | 4 | A |
| G | Set up furniture | 2 | 1 | 6 | D, E |
| H | Trial cooking | 3 | 1 | 7 | C, F |
| I | Dress rehearsal | 2 | 0 | not possible | G, H |

## Money
- Rent: 6 for each day until opening
- Late charge: a further 6 for each day after day 12
- **Total = money spent on speed + rent + late charge. The lowest total wins.**

## How a round runs
There are three stops: day 0, day 4 and day 8. At each stop:
1. Show the surprise, if there is one. It adds days to one job.
2. The player buys speed, sees the new opening day and total at once, then confirms.
3. The clock moves to the next stop. After day 8 it runs to opening day.

Details:
- Each job starts as soon as the jobs before it finish.
- A job is unfinished if its finish day is later than the current day. Surprises affect only unfinished jobs. If the job is already done, show "Lucky! Already done."
- Speed can be bought for any unfinished job, including one in progress, but its new finish day must still be later than the current day.
- Speed bought at an earlier stop cannot be sold back. Changes within a stop are free until confirmed.

## Surprises
| Round | Day 4 | Day 8 |
|---|---|---|
| 1 | Furniture truck breaks down: D +2 | Wrong parts sent: G +2 |
| 2 | Two staff quit: F +3 | Painter is sick: E +2 |

The round 2 painter surprise is often a **false alarm**. On the best path the painting is already finished by day 8, so the player sees "Lucky! Already done." If a player bought nothing, it still does not move the opening day. It matters only in some other plans, so players must check before spending. Do not hint at this during play.

Later versions can draw surprises from a seed. The first version uses these fixed ones, so every team can be compared.

## Best path
At each stop, try every allowed purchase and choose the lowest total using only what is known at that time. It does not look ahead at future surprises, so it is a fair comparison. A player can occasionally beat it by luck.

| Round | After day 0 | After day 4 | After day 8 |
|---|---|---|---|
| 1 | A1, E2, H1: opens 12, total 89 | add D2: opens 12, total 99 | add G1: opens 13, **total 117** |
| 2 | A1, E2, H1: opens 12, total 89 | add F2: opens 13, total 109 | buy nothing: opens 13, **total 109** |

"A1" means one day saved on job A.

## Expected values for tests
| Case | Opens on day | Total |
|---|---|---|
| No surprises, buy nothing | 15 | 108 |
| Round 1, buy nothing | 17 | 132 |
| Round 1, buy everything at day 0 | 10 | 136 |
| Round 1, best path | 13 | 117 |
| Round 2, buy nothing | 17 | 132 |
| Round 2, buy everything at day 0 | 13 | 160 |
| Round 2, best path | 13 | 109 |

So buying everything is worse than buying nothing, and choosing well beats both.

## Stars
- 3 stars: within 5 of the best path
- 2 stars: within 10
- 1 star: any other finish

## Screens
1. **Start:** team name, story, three rules
2. **Play:** jobs as bars on a day line, a tap to add or remove a saved day, a large opening day and total, the timer. Do not highlight the controlling chain.
3. **Round result:** total, stars, "One more try, with new surprises"
4. **Reveal:** the player's choices beside the best path for both rounds, now with the controlling chain highlighted
5. **Result code** for the leaderboard

If the timer ends, confirm the choices on screen and give later stops 20 seconds each.

## Look and sound
The main scene is the café, seen from the front with the wall cut away. It changes as the days pass.

| Moment | What players see | What they hear |
|---|---|---|
| Start | A dusty, empty shop with a "Coming soon" sign | Quiet street |
| Buying a day | Coins fly to the job, workers speed up, the bar shrinks with a snap | Coin clink, whoosh |
| Taking it back | The coins return and the bar stretches | Soft pop |
| Clock moves | The sky goes from day to night, and finished jobs appear in the café | Light ticking, tools |
| Furniture truck breaks down | The truck stops and smokes | Engine sputter |
| Wrong parts sent | A box opens and odd parts fall out | Clatter |
| Two staff quit | Two aprons are dropped and the staff walk off | Door bell, slam |
| Painter is sick | The painter sneezes on the ladder | Sneeze |
| "Lucky! Already done." | A green tick stamps the job | Bright chime |
| Last 30 seconds | The timer pulses gently | Slow heartbeat |
| Opening night | Lights come on, the ribbon is cut, customers walk in | Cheer, doorbell |

The result decides the opening night:
- **3 stars:** full café, a queue outside, fireworks, big confetti
- **2 stars:** busy café, confetti
- **1 star:** a few customers, one cat, and "The coffee is good. Try again?"

Every job gets the same animation and sound when bought. A purchase that did not help must not look or sound different, because that would give the answer away before the reveal.

## Reveal text
"You just did what project managers call **crashing**: paying to shorten a project. It only works on the jobs that control the finish date, and those can change after every surprise."

Site example: "Paying overtime to painters does not help if the lift installation is what is holding up handover."

## Discussion questions
1. Which purchase was wasted, and how could you have known?
2. Why did the jobs that mattered change after the first surprise?
3. When is it better to accept a late opening?

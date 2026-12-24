# Spec: Old Map, New City (game 55)

**Engine:** Detective. **Mode:** Solo or team. **Time:** 13 minutes.
**Hidden concept:** record reliability, subsurface utility engineering (SUE), utility quality levels A to D, independent sources, data fusion (shown only at the reveal).
**Why it is needed:** It prevents three plans that agree with each other and not with the ground.

## Story and rules shown to players
Somewhere under each street runs an old pipe. Four papers know where. They do not agree.
1. Four papers each point to one of 6 places. Tap a place to dig: a hole costs 12, the pipe pays 24.
2. After each street you see who was right. The ticks stay on the papers.
3. You may dig again, or leave it and go on.

## Numbers
- Sixteen streets, eight in each round, 6 places, 4 papers.
- A hole costs 12, the pipe pays 24. After every street you see where it was.
- Round 1: the papers are right 90, 65, 40 and 15 times in 100. Which is which is random.
- A wrong paper points to any of the other five places.
- **Twist, round 2:** three papers are right 85, 60 and 35 times in 100. The fourth always repeats one of them.
- 32 seconds for a street. If the time ends, you leave it.

## Fair scoring
The program keeps all possibilities (24 in round 1, 36 in round 2) and updates their chances after every street with Bayes. It digs at the most likely place as long as that pays on average. Stars count what your digging lost on average against this, so an unlucky street does not matter: 3 stars up to 5 in a round, 2 up to 16. In 100 game codes, the majority loses 17 and 15. Always the first paper loses 57 in round 1. Counting ticks loses only 2 in round 1, but 6 in round 2, because it counts the copy twice.

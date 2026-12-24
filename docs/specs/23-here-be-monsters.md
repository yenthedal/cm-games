# Spec: Here Be Monsters (game 23)

**Engine:** Map. **Mode:** Team, or solo. **Time:** 13 minutes.
**Hidden concept:** risk response: avoid, transfer, reduce, accept; expected value; risk capacity (shown only at the reveal).
**Why it is needed:** It prevents paying for small worries while the one danger that can end the company has no plan.

## Story and rules shown to players
You sail tomorrow. The map shows five monsters. Somebody drew them with great love.
1. Every monster comes with a chance and a loss. Choose one answer for each: go around, insurance, a guard, or hope.
2. Every answer has its price. You pay it before you sail.
3. The harbour pays 60, and you keep the rest of the purse. If the purse is empty at sea, ship and money are gone.

## Numbers
- Three voyages in each round, five dangers each. Purse 120 in round 1.
- Chances 1 to 7 in 10, losses 6 to 70. The big losses are rare: 1 or 2 in 10.
- Going around: nothing can happen. Insurance: you still lose 3. A guard: half of the loss. Hope: everything.
- Arrival pays 60. The score is the money at home minus the purse at the start.
- **Twist, round 2:** the purse is only 45. One big loss ends the voyage.
- 90 seconds for a voyage, 85 in round 2.

## Fair scoring
The program checks every plan (4 answers for 5 dangers, up to 1,024) with every possible luck, and takes the best average. Stars count only what your plan loses on average against it, so bad luck does not hurt them: 3 stars up to 8 in a round, 2 up to 20. In 20 game codes, hoping for everything loses 22 and 23. Being safe everywhere loses 30 and 39. Judging each monster by chance × loss alone loses nothing in round 1 and 22 in round 2.

// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Sell good pots, and look only where it pays.',
  tour: [
    ['#crew', 'Each card shows how many of the last 20 pots had a flaw.'],
    ['#price', 'What a repair costs now. It gets dearer with each step.'],
    ['#eye', 'Look for 5 coins. It finds every flaw made so far.'],
    ['#skip', 'Or carry on without looking.'],
  ],
  quiz: [
    ['A moment where work must stop until somebody has looked is a…', 'Hold point', 'Coffee break', 'Milestone payment', 'It is written in the inspection and test plan. Work goes on only after the check.'],
    ['Where does an inspection pay most?', 'Just before something gets covered', 'At the very end', 'After every single step', 'Rebar is easy to correct before the concrete. After that you need a hammer.'],
    ['A look costs 5. A flaw is there 1 time in 10, and later costs 80. Do you look?', 'Yes, 8 is more than 5', 'No, 9 of 10 are fine', 'Only if the worker is new', 'The expected damage is 0.1 × 80 = 8. The look is cheaper.'],
  ],
  take: 'Check after risky work, and before it disappears under the next layer.',
};

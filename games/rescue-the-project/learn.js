// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Get all boats home with few missing stretches and little wasted coal.',
  tour: [
    ['#boats', 'Look at each boat: how far it came, and how much coal is gone.'],
    ['#cap', 'These numbers show the plan, the way done and the coal used.'],
    ['#shout', 'People shout. It does not have to be true.'],
  ],
  quiz: [
    ['You compared planned, done and spent. This method is…', 'Earned value', 'Cash flow', 'Life-cycle costing', 'Earned value adds the third number, the work really done, and so separates “late” from “too expensive”.'],
    ['Planned 100, earned 80, spent 80. How is the project?', 'Late, but not too expensive', 'On budget and on time', 'Too expensive, but on time', 'SPI = 80 ÷ 100 = 0.8, so late. CPI = 80 ÷ 80 = 1, so each coin buys what it should.'],
    ['Planned 100 and spent 100. The boss is happy. What do you ask?', 'How much work is really done?', 'Who gets the bonus?', 'Can we spend faster?', 'Spent against planned says nothing about progress. With 70 done, you are late and over budget.'],
  ],
  take: 'Never report money spent without the work done beside it.',
};

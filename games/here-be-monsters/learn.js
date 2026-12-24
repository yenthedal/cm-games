// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Bring the ship home with the most money left.',
  tour: [
    ['#chart', 'Your way and the monsters on it.'],
    ['#odds', 'How likely this monster comes, and what it costs.'],
    ['#how', 'Choose one answer for each monster. Each has a price.'],
    ['#purse', 'If the purse is empty at sea, all is gone.'],
  ],
  quiz: [
    ['Going around, insurance, a guard, or hope. These four are…', 'Avoid, transfer, reduce, accept', 'Plan, do, check, act', 'Scope, time, cost, quality', 'They are the four basic responses to a risk.'],
    ['A risk comes 1 time in 10 and costs 50. The insurance costs 12. The loss would not ruin you. What is better?', 'Accept it', 'Insure it', 'Stop the project', 'The expected loss is 5, less than 12. Accept it and keep some money ready.'],
    ['The same chance, but the loss would close your company. Now?', 'Insure it, even above the expected loss', 'Accept it, the average is still 5', 'Do not talk about it', 'You cannot take an average over a blow that ends the game. Rare and ruinous risks are the ones to transfer.'],
  ],
  take: 'Compare the price of an answer with chance × loss. But first ask if you would survive the loss.',
};

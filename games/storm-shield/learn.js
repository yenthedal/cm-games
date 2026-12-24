// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Lose as little as you can in the storm with six planks.',
  tour: [
    ['#board', 'Blue drops: how likely a hit is. The pink number: what it costs.'],
    ['#planks', 'Your planks. Yellow marks show how many a place needs.'],
    ['#go', 'Let the storm come.'],
  ],
  quiz: [
    ['You compared chance and damage. The size of a risk is…', 'Probability × impact', 'Impact only', 'Probability only', 'Both count. A small thing that comes every day can cost more than a rare disaster.'],
    ['A: 5 in 10, costs 20. B: 1 in 10, costs 80. Which one is bigger?', 'A', 'B', 'They are the same', 'A: 0.5 × 20 = 10. B: 0.1 × 80 = 8.'],
    ['A needs 5 planks and saves 10. C needs 2 planks and saves 7. You have few planks. What first?', 'C', 'A', 'Neither', 'C saves 3.5 for each plank, A only 2. Rank protection by what it saves for its price.'],
  ],
  take: 'Do not protect the scariest thing first. Protect where each rupee takes away the most risk.',
};

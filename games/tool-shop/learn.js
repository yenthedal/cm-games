// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Find the hidden things with the right tools, for little money.',
  tour: [
    ['#jobs', 'Five things are hidden. Look what they are made of, how deep, and in which ground.'],
    ['#shelf', 'The tools. Red words are advertising, the small print is true.'],
    ['#purse', 'You have 150 coins at most.'],
  ],
  quiz: [
    ['Each tool failed somewhere. This is its…', 'Detection limit', 'Price class', 'Battery life', 'It depends on the material, the depth and the soil.'],
    ['A plastic water pipe without wire lies in wet clay. Which one is weakest here?', 'An electromagnetic locator', 'A test hole', 'An acoustic method', 'A locator needs metal or a tracer wire. Radar is poor too, because wet clay swallows the signal.'],
    ['You can afford two methods. What is a good pair?', 'Two that fail in different places', 'Two of the same, for safety', 'The two newest', 'A locator for metal and radar for plastic cover each other. Two of the same miss the same pipe.'],
  ],
  take: 'First the soil and the pipe, then the tool. And combine methods with different weak spots.',
};

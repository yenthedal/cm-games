// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Finish as many houses as you can. Half-done ones count against you.',
  tour: [
    ['#board', 'Houses go from shop to shop. A shop can only use what waits in its tray.'],
    ['#cards', 'Play one card on one shop each day.'],
    ['#cup', 'Then roll the dice.'],
  ],
  quiz: [
    ['The dice were fair and the line still lost houses. Why?', 'Because of variability', 'Because of lazy shops', 'Because of too few dice', 'Bad days are passed on, good days are wasted when the tray is empty. The ups and downs never cancel.'],
    ['Which crew helps the next trade most?', 'One that does 5 rooms every day', 'One that does 2 or 8, on average 5', 'One that does 8 today and is gone tomorrow', 'With the same average, a steady flow keeps the others busy. A plan can count on it.'],
    ['A small stock of finished rooms between two trades is…', 'A buffer', 'Pure waste', 'A delay', 'It protects the second trade from the bad days of the first. Too big, it only costs time and money.'],
  ],
  take: 'Before you ask for more speed, ask for less up and down. Reliable beats fast.',
};

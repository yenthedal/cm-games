// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Find the house that costs least in all its years.',
  tour: [
    ['#parts', 'For each part choose a cheap or a better one.'],
    ['#purse', 'Money for the first day only.'],
    ['#years', 'How long they stay. This changes everything.'],
    ['#bill', 'What it costs year after year.'],
  ],
  quiz: [
    ['Price + energy + care + buying it again is the…', 'Life-cycle cost', 'First cost', 'Market price', 'It counts the whole life, not only the first day.'],
    ['Lamp A costs 100 and 50 a year. Lamp B costs 300 and 10 a year. For 10 years?', 'B', 'A', 'The same', 'A: 100 + 500 = 600. B: 300 + 100 = 400. After 5 years they are equal.'],
    ['The same lamps for a site office that stands 2 years?', 'A', 'B', 'Neither', 'A: 200, B: 320. How long you need it decides, not quality alone.'],
  ],
  take: 'Always ask: for how many years? Then compare the whole sum, not the first bill.',
};

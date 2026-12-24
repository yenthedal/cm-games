// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Earn the most each day with the right number of trucks.',
  tour: [
    ['#scene', 'Watch who waits: the digger or the trucks.'],
    ['#less, #more', 'Choose how many trucks. Each costs 35 a day.'],
    ['#rent', 'Choose a digger. A bigger one fills faster.'],
    ['#facts', 'What happened yesterday. Use it for today.'],
  ],
  quiz: [
    ['Matching trucks to the digger is called…', 'Fleet balancing', 'Crashing', 'Levelling', 'Both should wait as little as possible.'],
    ['The digger fills a truck in 4 minutes. A truck needs 20 minutes for the whole round. How many trucks?', '5', '4', '10', '20 ÷ 4 = 5. With 4 the digger waits, with 10 half of them stand in a queue.'],
    ['Trucks queue at a narrow bridge. What helps?', 'Something for the bridge', 'A faster digger', 'Three more trucks', 'The bridge is the bottleneck. More speed before it only makes the queue longer.'],
  ],
  take: 'Watch who is waiting. Money helps only at the bottleneck.',
};

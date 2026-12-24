// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Order each thing so that it comes neither too early nor too late.',
  tour: [
    ['#stamps', 'Each stamp shows how long the thing travels, and when it is needed.'],
    ['#cal', 'Your weeks. One letter in each week.'],
    ['#none', 'You may also send nothing this week.'],
  ],
  quiz: [
    ['The thing that travels for many weeks must be ordered first. It is a…', 'Long-lead item', 'Bulk item', 'Spare part', 'Lifts, switchgear, façade parts and special steel often take months to make and deliver.'],
    ['A transformer needs 30 weeks. It is needed in week 40. You keep 4 weeks of safety. Order it by…', 'Week 6', 'Week 10', 'Week 36', '40 − 30 − 4 = 6. That can be before the design feels finished.'],
    ['You order bricks for the whole tower on day one. What is the problem?', 'You pay for storage, damage and early money', 'There is none, early is safe', 'Bricks get old', 'Too early also costs. Just in time means: late enough to need no yard, early enough to stop nobody.'],
  ],
  take: 'Order by = needed − delivery time − a little safety. Sort by this date, not by price.',
};

// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Catch today’s price in your net. A tight net pays more.',
  tour: [
    ['#pic', 'This is what you must price.'],
    ['#line', 'Red signs show older prices of similar things, and how long ago.'],
    ['#nets', 'Choose a tight or a wide net. Tight pays 100, wide pays 50.'],
  ],
  quiz: [
    ['You used old prices of similar things, before any drawing. That is…', 'A conceptual estimate', 'A detailed estimate', 'A final account', 'It is made early from past projects, and corrected for size and time.'],
    ['A school cost ₹100 lakh four years ago. Prices rise 5 in 100 a year. The same school today?', 'About ₹122 lakh', '₹120 lakh exactly', '₹105 lakh', '100 × 1.05 four times is 121.6. The rise also rises, which is called escalation.'],
    ['A tank for 100 people costs 10. What is a fair first guess for 200 people?', 'Less than 20', 'Exactly 20', 'More than 20', 'Twice the size rarely costs twice as much: one gate, one crew and one engineer serve both. This is economy of scale.'],
  ],
  take: 'An honest early price is a range. Say which old job it came from, its size and its year.',
};

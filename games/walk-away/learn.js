// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'End with as much money as you can. You may also stop.',
  tour: [
    ['#deck', 'The cards that are still in the pile. Good and bad ones.'],
    ['#spent', 'What you have paid so far.'],
    ['#off', 'You may sell the car and go home by bus at any stop.'],
  ],
  quiz: [
    ['The money already spent on the car is a…', 'Sunk cost', 'Fixed cost', 'Risk reserve', 'It is gone whatever you do next, so it must not take part in the next decision.'],
    ['A pump has cost ₹40k so far. Finishing costs ₹30k more. A new one costs ₹20k. What is better?', 'Buy the new one', 'Finish it, or the ₹40k is wasted', 'Finish half', 'Compare only what lies ahead: 30 against 20. The 40 is gone in both cases.'],
    ['You have spent a lot, and finishing now costs less than it is worth. What then?', 'Go on', 'Stop, because you spent too much', 'Ask who made the mistake', 'It works in both directions. A bad past is no reason to stop when the future pays.'],
  ],
  take: 'At every stage ask: “If I came here today for the first time, would I start this?”',
};

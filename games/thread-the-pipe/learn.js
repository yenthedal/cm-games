// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Bring the snake to the tap for the lowest price.',
  tour: [
    ['#lcd', 'The way from left to right. Dotted squares are too close to something.'],
    ['#bands', 'The price of each depth. Deeper is dearer.'],
    ['#pad', 'Steer here. C takes one square back.'],
    ['#best', 'Your cost so far. A bend costs 4.'],
  ],
  quiz: [
    ['A new line and an old one want the same ground. This is a…', 'Utility conflict', 'Variation', 'Cold joint', 'It also counts when they do not touch, but come too close.'],
    ['Why keep space between a water main and a power cable?', 'Leaks, heat and repair work', 'It looks tidy', 'Old maps need it', 'The needed clearance depends on the kinds of lines and the local rules.'],
    ['The straight route crosses three old lines. A small detour crosses none and is 5 in 100 longer.', 'Compare the whole cost, the detour often wins', 'Straight is always cheapest', 'Go deeper under all three', 'Crossings bring test holes, supports, slow digging and risk. Depth is dear too.'],
  ],
  take: 'Solve the conflict on the drawing. There it costs an eraser, in the trench a standing crew.',
};

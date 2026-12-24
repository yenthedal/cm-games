// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Stop the breaking before it spreads through the window.',
  tour: [
    ['#window', 'The pane with the butterfly breaks. The number says how many broken neighbours a pane can stand.'],
    ['#bars', 'Three pieces of lead. A pane with lead holds one neighbour more.'],
    ['#go', 'Now let it happen. You get two tries.'],
  ],
  quiz: [
    ['One small break brought down many panes. This is…', 'Cascading risk', 'A sunk cost', 'A clash', 'One failure loads its neighbours, and they fail as well.'],
    ['Where did the lead help most?', 'At the few places every path must pass', 'Around the biggest pane', 'Spread evenly', 'Cut the path and everything behind it is safe. Spreading protection thinly stops nothing.'],
    ['One late drawing stops steel, then concrete, then façade. What is the best protection?', 'Time buffer right after the drawing', 'More people in the façade crew', 'A penalty for all', 'Stop the chain near its beginning. Each step later, more people are already waiting.'],
  ],
  take: 'Ask of each small failure: what does it push over next? Then put protection at the crossing points.',
};

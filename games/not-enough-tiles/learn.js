// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Cover the floor and order just enough tiles.',
  tour: [
    ['#floor', 'Slide each row. A piece cut off here may finish another row.'],
    ['#need', 'This many tiles the rows need now.'],
    ['#less, #more', 'Add a few spare ones, because some will crack.'],
    ['#total', 'A tile costs 10 now, but 30 if you run short.'],
  ],
  quiz: [
    ['You counted tiles from the drawing and added some for cuts and cracks. This is…', 'Quantity take-off with wastage', 'Stock-taking', 'Quality control', 'The take-off gives the net quantity. Wastage is the allowance on top for cutting and breaking.'],
    ['A floor of 50 m² has 8 in 100 wastage. How much do you order?', '54 m²', '50 m²', '58 m²', '50 × 1.08 = 54. Too little stops the crew, too much is money on the ground.'],
    ['Which waste can you reduce at the desk?', 'Cutting waste, with a better layout', 'Breakage, with a better drawing', 'None, waste is only luck', 'Cutting waste depends on where the first tile starts. Breakage is chance, so it needs an allowance.'],
  ],
  take: 'Draw the layout before you order. Then use the offcuts, and add an allowance only for what is chance.',
};

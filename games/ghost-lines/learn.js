// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Read the echoes and find the pots.',
  tour: [
    ['#sheet', 'The echoes. Every arch has something under its top.'],
    ['#ctl', 'Move your yellow arch onto it, and change its width until it fits.'],
    ['#spades', 'You have 5 holes. An empty one costs 8.'],
    ['#go', 'Dig where the arch fits.'],
  ],
  quiz: [
    ['A pipe draws an arch in the radar picture. This arch is a…', 'Hyperbola', 'Sine wave', 'Contour line', 'On both sides of the pipe the way is longer, so the echo comes later.'],
    ['Where exactly is the pipe?', 'Under the top of the arch', 'At its left foot', 'In the middle of the darkest line', 'At the top, the antenna stands straight above the pipe and the way is shortest.'],
    ['The echo returns after 40 ns. The soil carries the pulse at 0.1 m per ns. How deep is it?', '2 m', '4 m', '0.4 m', '0.1 × 40 ÷ 2 = 2. The pulse goes down and comes back, so you take half.'],
  ],
  take: 'Radar measures time. Without the speed of the soil, a depth is only a guess.',
};

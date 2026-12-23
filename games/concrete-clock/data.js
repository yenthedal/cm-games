// Concrete Clock: all numbers and words. Draft: not tested with players.
export const GAME_ID = 30;
export const ROUNDS = [{ cols: 6, rows: 4, seconds: 300 }, { cols: 5, rows: 4, seconds: 240 }];
export const DRIVE = 20, WOBBLE = 3, BACK = 12, FILL = 9, LIFE = 45, EDGE = 40, TRUCKS = 8, GAP = 3, FLAGS = 3;
export const POINTS = 10, CRACK = 4, WASTE = 10, WARN = 8, STEP = 0.25;
export const EVENTS = {
  wedding: { lasts: 50, soon: 'Radio: a wedding is setting off. Down our road, naturally.', now: 'Wedding procession. The groom’s horse sets the pace. Trucks at half speed.', end: 'The horse has turned left. The road is clear.' },
  tea: { lasts: 10, soon: 'The tea man is on his way.', now: 'Tea. Nobody moves for ten seconds. This is not negotiable.', end: 'Cups down. Rakes up.' },
  sun: { lasts: 80, soon: 'The sun is coming out from behind the water tank.', now: 'Hot sun. Everything dries faster now.', end: 'A cloud. A small one, but we will take it.' },
};
export const SAY = {
  start: 'Call a truck, then tap squares to plant flags.',
  noflag: 'Truck at the gate! Where should it go? Plant a flag.',
  wait: 'The crew is waiting for a truck. They have started dancing.',
  crack: 'Crack! The square next to it had already dried.',
  waste: 'That load went hard in the drum. It is a very large pebble now.',
  empty: 'All eight trucks are out.',
  half: 'Half the floor is in. The boss has stopped chewing his pen.',
  last: 'Last square!',
};
export const ENDS = {
  3: ['Smooth as a dance floor', 'The crew is already testing that.'],
  2: ['It will hold', 'Put the carpet over the interesting bits.'],
  1: ['Modern art', 'The pebbles can go in the garden. Another go?'],
};

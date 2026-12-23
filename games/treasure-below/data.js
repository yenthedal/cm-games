// All numbers and words for Treasure Below.
export const GAME_ID = 51;
export const COLS = 7, ROWS = 8, BOXES = 6;
export const START = 80, VALUE = 40, HIT = 25;
export const COST = { listen: 1, peek: 3, dig: 4 };
export const RAIN_AFTER = 24; // actions
export const ROUND_SECONDS = [300, 240];
export const STARS = [0.9, 0.65];
export const LINES = {
  iron: { sign: 'tap', hears: true, name: 'water pipe', hit: 'That was the water pipe. The hen has taken up swimming.' },
  wire: { sign: 'meter', hears: true, name: 'electric wire', hit: 'That was the electric wire. The whole lane went dark, then loud.' },
  blue: { sign: 'bluecap', hears: false, name: 'plastic pipe', hit: 'That was the new plastic pipe. The plumber will be delighted.' },
};
export const SAY = {
  start: ['I buried six lunch boxes of savings. Then I hid the map from myself.', 'New garden, my sister’s. The plumber used plastic for one pipe, and your stick cannot hear plastic.'],
  rain: 'Rain! That corner is wet clay now. The stick hears nothing in wet clay.',
  soft: ['Soft. Just soil.', 'Nothing. A worm, maybe.', 'Soft all the way.'],
  hard: ['Tok! Something hard.', 'Tok, tok. Hard.', 'That is not soil.'],
  box: ['My good lunch box! 40 coins.', 'That one had the pickle money. 40 coins.', 'Ha! 40 coins, and a spoon.'],
  empty: ['An excellent hole. Nothing in it.', 'Good digging. Wrong place.', 'The hen likes it, at least.'],
};

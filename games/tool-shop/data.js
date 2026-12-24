// Numbers and words. Change these to rebalance the game.
export const GAME_ID = 52, TRIPS = 3, JOBS = 5, SHELF = 6, PURSE = 150, TIME = [80, 68]; // shopping trips in each round, jobs, tools on the page, coins, seconds for each trip
// what is buried. iron, metal, live, plastic, hollow, water: what a tool can notice
export const THINGS = {
  iron: { name: 'Iron water pipe', is: ['iron', 'metal', 'water'] }, cable: { name: 'Live power cable', is: ['metal', 'live'] }, dead: { name: 'Old dead cable', is: ['metal'] }, plastic: { name: 'Plastic water pipe', is: ['plastic', 'water'] }, gas: { name: 'Plastic gas pipe', is: ['plastic'] }, drain: { name: 'Empty clay drain', is: ['hollow'] },
};
export const SOILS = { sand: 'dry sand', stony: 'dry stones', clay: 'clay', wet: 'wet mud' }, DEPTHS = [0.4, 1, 1.5, 2.5];
export const PAY = { 0.4: [30, 40], 1: [35, 55], 1.5: [45, 65], 2.5: [55, 80] }; // coins for a job, by depth
// sees: what it finds. deep: metres. soil: only there. each: coins for every use. grip: needs an end that sticks out
export const TOOLS = [
  { id: 'wand', name: 'Humming Wand', boast: 'It KNOWS where the power is!', small: 'Live cables only. Down to 1.5 m, any soil.', price: 35, sees: ['live'], deep: 1.5 },
  { id: 'cart', name: 'The Echo Cart', boast: 'Sees EVERYTHING underground!', small: 'Down to 1.5 m. Blind in clay and wet mud.', price: 75, sees: ['metal', 'plastic', 'hollow'], deep: 1.5, soil: ['sand', 'stony'] },
  { id: 'clip', name: 'Clip and Caller', boast: 'One end speaks, you listen!', small: 'Metal with an open end to clip on. 2.5 m.', price: 45, sees: ['metal'], deep: 2.5, grip: true },
  { id: 'hat', name: 'The Magnet Hat', boast: 'Feel the pull of IRON!', small: 'Iron only. Down to 2.5 m, any soil.', price: 35, sees: ['iron'], deep: 2.5 },
  { id: 'horn', name: 'Listening Horn', boast: 'Hear water whisper!', small: 'Pipes with water in them. Down to 1 m.', price: 30, sees: ['water'], deep: 1 },
  { id: 'pan', name: 'Treasure Pan', boast: 'As seen on a pirate ship!', small: 'Any metal, but only down to 0.4 m.', price: 15, sees: ['metal'], deep: 0.4 },
  { id: 'vacuum', name: 'Honest Vacuum', boast: 'Digs softly. Sees it with your eyes!', small: 'Finds all, to 1.5 m. Plus 20 for each use.', price: 20, sees: ['metal', 'plastic', 'hollow'], deep: 1.5, each: 20 },
  { id: 'twig', name: 'Grandpa’s Twigs', boast: 'Trusted for 4000 YEARS!', small: 'For decoration. Finds nothing. No refunds.', price: 15, sees: [], deep: 0 },
  { id: 'worm', name: 'The Brave Worm', boast: 'Goes where no man fits!', small: 'Crawls through empty pipes. Any depth, any soil.', price: 40, sees: ['hollow'], deep: 9 },
];
export const SAY = { ask: 'Tap the tools you want. They must do the five jobs below.', rain: 'The monsoon is here. Sand and stones are wet mud now.', left: '{n} coins left. Unspent coins stay yours.', poor: 'Not enough coins for that.', send: 'The crew goes out.', idle: 'You bought nothing. The crew played cards.', end: '{n} of {t} things found. {c} coins.', lost: 'Nobody could find it' };
export const ENDS = { 3: ['Reader of small print', 'No advert will ever be safe from you.'], 2: ['A good customer', 'The shop liked you a little too much.'], 1: ['Salesman of the month', 'He bought a boat. Try again.'] };

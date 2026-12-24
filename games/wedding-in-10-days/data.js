// Numbers and words. Change these to rebalance the game.
export const GAME_ID = 1, DAYS = 8, ACCIDENT = 25, TIMES = [110, 88]; // working days; what an accident costs, in hundreds of rupees; seconds for each wedding
export const JOBS = [
  { id: 'tent', name: 'Tent' }, { id: 'paint', name: 'Paint the wall' }, { id: 'lamps', name: 'Lamps' }, { id: 'flowers', name: 'Flowers' },
  { id: 'stage', name: 'Stage' }, { id: 'floor', name: 'Wash the floor' }, { id: 'oven', name: 'Clay oven' }, { id: 'sweets', name: 'Sweets' },
];
// a comes before b. real: the reason is about things, not people. gap: free days needed between them
export const REAL = [
  { a: 'tent', b: 'lamps', why: 'The lamps hang from the tent.' }, { a: 'oven', b: 'sweets', why: 'The sweets are cooked in that oven.' }, { a: 'paint', b: 'floor', why: 'Paint drips on the floor.' }, { a: 'stage', b: 'flowers', why: 'The flowers are tied to the stage.' },
  { a: 'tent', b: 'stage', why: 'The poles stand where the stage will be.' }, { a: 'paint', b: 'flowers', why: 'Flowers do not like wet paint.' }, { a: 'oven', b: 'floor', why: 'Building an oven is a muddy business.' }, { a: 'stage', b: 'lamps', why: 'The cable runs under the stage.' },
  { a: 'oven', b: 'sweets', gap: 1, why: 'The clay needs one whole day to dry.' }, { a: 'paint', b: 'floor', gap: 1, why: 'The paint is wet for one whole day.' }, { a: 'tent', b: 'paint', why: 'The tent keeps the rain off fresh paint.' }, { a: 'floor', b: 'flowers', why: 'The hose would flatten the flowers.' },
];
export const HABIT = [
  'Grandfather always did it so.', 'What would the neighbours say?', 'It was like that at Rinku’s wedding.', 'My astrologer has a feeling.', 'That is how we do it. Full stop.', 'I have already told everybody.', 'It looks better in the photos.', 'Your aunt will cry otherwise.', 'I read it on a calendar.', 'We have never tried anything else.',
];
export const TELLERS = ['Mother', 'Uncle', 'Grandmother', 'The cook', 'Pinky', 'The neighbour', 'The electrician'];
export const WEDDINGS = ['Meena’s wedding', 'Her brother’s wedding', 'The cousin’s wedding', 'The cook’s own wedding'];
export const SAY = { ask: 'Tap a job, then a day. The number is its price that day.', day: '{j}: now tap a day.', swap: 'Swapped.', put: '{j} on day {d}, for {c}.', empty: 'Every job needs a day first.', bad: '{b} came too early! {w} −{c}', dry: '{b} came one day too early! {w} −{c}', fine: 'Not one accident.', cry: '{n} broken {h}, and nobody noticed.', late: 'The guests are here! The rest was done in a panic.' };
export const ENDS = { 3: ['They still talk about it', 'You heard the reasons, and not only the voices.'], 2: ['Nice, with small stains', 'Some jobs waited politely, for nothing.'], 1: ['A wedding to remember', 'The photos are very funny. Try again.'] };

// Numbers and words. All numbers are GAME VALUES, chosen for play. They are not research results.
export const GAME_ID = 60, TIME = 6, EFFORT = 8; // seconds for a stop, effort points for the whole street
// What each tier tells you: position, material, function, condition. 0 = little, 3 = strong
export const TIERS = { T1: [1, 2, 2, 0], T2: [1, 2, 1, 2], T3: [3, 0, 0, 0], T4: [2, 1, 1, 1], T5: [3, 3, 3, 3] };
export const BILL = 2, WEAK = 2, CHECK = 4, HIT = 12, PATH = 5, MARK = 5, LEVEL = 2, FADE = 4;
// BILL coins for each missing level of position and material in the emergency. Position under WEAK is weak. CHECK effort to find the pipe before the drill.
// HIT coins if the drill hits, 1 time in 2. PATH and MARK are prizes. LEVEL coins for each level known at the end. Condition loses a level after FADE stops.
// The eight stops of this street, in the order of the story. tools: tier -> effort. The plain names are for play, the exact names for the last pages.
export const STOPS = [
  { id: 'E5', year: 1988, plain: 'Open trench', name: 'Open-cut installation', tools: { T2: 1, T3: 1, T5: 3 }, say: 'A new pipe goes in. The ground is open today.' },
  { id: 'E7', year: 1997, plain: 'Emergency repair', name: 'Maintenance and repair', tools: { T2: 1, T3: 1, T5: 3 }, say: '' },
  { id: 'E1', year: 2009, plain: 'Old drawings', name: 'Records review', tools: { T1: 1 }, say: 'Somebody opens the cupboard with the old papers.' },
  { id: 'E2', year: 2010, plain: 'Site walk', name: 'Reconnaissance', tools: { T2: 1, T3: 3 }, say: 'A walk along the street. The covers can be opened.' },
  { id: 'E3', year: 2010, plain: 'Scan the ground', name: 'Non-intrusive investigation', tools: { T4: 4 }, say: 'The ground is closed. A cart can listen through it.' },
  { id: 'E4', year: 2011, plain: 'Small test pit', name: 'Intrusive verification', tools: { T5: 6 }, say: 'One small hole would show the pipe. It is dear now.' },
  { id: 'E6', year: 2012, plain: 'Drill under the road', name: 'Trenchless installation', tools: { T4: 2 }, say: '' },
  { id: 'E8', year: 2031, plain: 'Pipe retired', name: 'Decommissioning', tools: { T1: 1 }, say: 'The old pipe is switched off. It stays in the ground.' },
];
export const TIER_NAMES = { T1: ['Records / digital', 'drawings, GIS, staff memory'], T2: ['Optical / visual', 'photos, 360 images, open manholes'], T3: ['Geospatial survey', 'GNSS, total station, LiDAR'], T4: ['Geophysical / NDT', 'GPR, electromagnetic locating'], T5: ['Intrusive / direct', 'test pit, hand measurement of an exposed pipe'] };
export const TOOLS = { T1: 'Read the papers', T2: 'Take photos', T3: 'Measure the place', T4: 'Listen from above', T5: 'Measure by hand', check: 'Find the pipe first', E6T4: 'Save the drilled path', E8T1: 'Mark it: out of use' };
export const LABELS = ['Place', 'Material', 'Use', 'Health'], ASPECTS = ['Position', 'Material', 'Function', 'Condition'];
export const SAY = { bill: 'Water everywhere! What nobody knew cost {v} coins. The repair changes the pipe.', free: 'Water everywhere! But everybody knew the pipe. The repair changes it.', weak: 'The drill must pass the old pipe. Nobody is sure where it is.', sure: 'The drill must pass the old pipe. We know where it is.', hit: 'Bang. That was the old pipe: −{v}.', miss: 'Lucky! It went past by a hand.', past: 'It passes the pipe with room to spare.', skip: 'The ground closes. Nobody wrote it down.', skip2: 'Nothing written down.', got: 'Written down.', dear: 'Not enough effort left.', lift: 'Now lift the road. Bright: what is there. Pale: what the city remembers.' };
export const GO = { none: 'Skip, we are in a hurry', some: 'Go on', drill: 'Drill now' };
export const ENDS = { 3: ['The city remembers', 'Somebody will say thank you in fifty years.'], 2: ['The city has a hunch', 'It is down there. Somewhere.'], 1: ['What pipe?', 'The city forgets fast. Try the street again.'] };
// One sentence for the stop where the difference to the best plan was biggest
export const DIFF = {
  E5: 'The first open trench made the difference: two cheap records there would have made the emergency much cheaper.', E7: 'The repair made the difference: it changed the pipe, and the open trench was the cheap moment to write that down.',
  E1: 'The old drawings made the difference: they could not add enough to what the open trenches can tell.', E2: 'The site walk made the difference: that effort was worth more at an open trench.', E3: 'The scan made the difference: it costs more than a record in the open trench, and tells less.', E4: 'The test pit made the difference: it finds again, at a high price, what was visible for free in the trench.',
  E6: 'The drill made the difference: a saved path is cheap on that day, and hard to find later.', E8: 'The last stop made the difference: a retired pipe without a mark is a surprise for the next crew.', none: 'You did what the best plan does. The ground opened twice, and twice somebody wrote it down.', mix: 'No single stop made the difference: the effort was spread over too many places.',
};

// Every finished game. The hub and the leaderboard both read this list.
export const GAMES = [
  { id: 4, slug: 'opening-night', name: 'Opening Night', line: 'Get a café open before the money runs out.', mode: 'Solo or team', team: true, solo: true, topic: 'Time and money', minutes: 13, better: 'low', show: s => `₹${s}k spent` },
  { id: 2, slug: 'domino-city', name: 'Domino City', line: 'Guard a clockwork town from a crow with a spanner.', mode: 'Solo or team', team: true, solo: true, topic: 'Time and money', minutes: 13, better: 'high', show: s => `${s} coins kept` },
  { id: 51, slug: 'treasure-below', name: 'Treasure Below', line: 'Granny buried her savings. So did the plumber, sort of.', mode: 'Solo or team', team: true, solo: true, topic: 'What is underground', minutes: 13, better: 'high', show: s => `${s} coins` },
  { id: 35, slug: 'any-minute-now', name: 'Any Minute Now', line: 'Nine things are about to go wrong. You have a red pen.', mode: 'Solo or team', team: true, solo: true, topic: 'Staying safe', minutes: 13, better: 'high', show: s => `${s} points` },
  { id: 30, slug: 'concrete-clock', name: 'Concrete Clock', line: 'Eight trucks, one floor, and a wedding on the only road.', mode: 'Solo or team', team: true, solo: true, topic: 'Time', minutes: 13, better: 'high', show: s => `${s} points` },
  { id: 11, slug: 'bid-battle', name: 'Bid Battle', line: 'The lowest price gets the job. And the bill.', mode: 'Solo or team', team: true, solo: true, topic: 'Money', minutes: 13, better: 'high', show: s => `₹${s} lakh` },
  { id: 27, slug: 'parade-of-trades', name: 'Parade of Trades', line: 'Roll the dice. Pass the house. Try not to wait.', mode: 'Solo or team', team: true, solo: true, topic: 'Time', minutes: 13, better: 'high', show: s => `${s} points` },
  { id: 59, slug: 'five-owners', name: 'Five Owners, One Road', line: 'Everyone has a map. Nobody has the whole one.', mode: 'Team, or solo', team: true, solo: true, topic: 'Under the ground', minutes: 13, better: 'high', show: s => `${s} coins` },
  { id: 3, slug: 'lazy-genius', name: 'Lazy Genius', line: 'Do everything as late as you dare. Then nap.', mode: 'Solo or team', team: true, solo: true, topic: 'Time', minutes: 13, better: 'high', show: s => `${s} naps` },
  { id: 5, slug: 'kitchen-rush', name: 'Kitchen Rush', line: 'Ten dishes, five cooks, one hungry wedding.', mode: 'Solo or team', team: true, solo: true, topic: 'People', minutes: 13, better: 'high', show: s => `${s} coins` },
  { id: 10, slug: 'not-enough-tiles', name: 'Not Enough Tiles', line: 'Slide, cut and order. Then listen for the crack.', mode: 'Solo or team', team: true, solo: true, topic: 'Money', minutes: 13, better: 'high', show: s => `${s} coins` },
  { id: 12, slug: 'broke-billionaire', name: 'Broke Billionaire', line: 'Rich on paper. The box says otherwise.', mode: 'Solo or team', team: true, solo: true, topic: 'Money', minutes: 13, better: 'high', show: s => `${s} thousand` },
  { id: 14, slug: 'walk-away', name: 'Walk Away', line: 'An old car, a steep hill and a persuasive mechanic.', mode: 'Solo or team', team: true, solo: true, topic: 'Money', minutes: 13, better: 'high', show: s => `${s} coins` },
  { id: 17, slug: 'hot-potato', name: 'Hot Potato', line: 'Somebody has to hold it. Not you, surely?', mode: 'Team or solo', team: true, solo: true, topic: 'People', minutes: 13, better: 'high', show: s => `${s} gold` },
  { id: 22, slug: 'long-way-home', name: 'Long Way Home', line: 'A house full of things from very far away.', mode: 'Solo or team', team: true, solo: true, topic: 'Money', minutes: 13, better: 'high', show: s => `${s} coins` },
  { id: 24, slug: 'storm-shield', name: 'Storm Shield', line: 'Six planks, nine places, and a very large cloud.', mode: 'Solo', team: false, solo: true, topic: 'Surprises', minutes: 13, better: 'high', show: s => `${s} coins` },
  { id: 28, slug: 'tiny-city-yard', name: 'Tiny City Yard', line: 'Seven boxes, no space, and a lot of walking.', mode: 'Solo or team', team: true, solo: true, topic: 'Space', minutes: 13, better: 'high', show: s => `${s} points` },
];
export const gameById = id => GAMES.find(g => g.id === id);

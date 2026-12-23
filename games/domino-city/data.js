// All numbers and words for Domino City.
export const GAME_ID = 2;
export const PURSE = 50, GUARD = 3, LATE = 20;
export const ROUND_SECONDS = [300, 240], LATER_SECONDS = 20;
export const JAM = [1, 2]; // how many ticks the crow's spanner holds a toy, by round
export const STARS = [0.95, 0.82];
// Each toy: [step along the table 0-3, lane 0-2, toys it waits for]
export const PLANS = {
  five: { A: [0, 0, ''], B: [0, 2, ''], C: [1, 0, 'A'], D: [1, 2, 'AB'], E: [2, 1, 'CD'] },
  seven: { A: [0, 1, ''], B: [1, 0, 'A'], C: [1, 1, 'A'], D: [1, 2, 'A'], E: [2, 0, 'B'], F: [2, 2, 'CD'], G: [3, 0, 'E'] },
  eight: { A: [0, 0, ''], B: [0, 2, ''], C: [1, 0, 'A'], D: [1, 1, 'AB'], E: [1, 2, 'B'], F: [2, 0, 'CD'], G: [2, 2, 'DE'], H: [3, 1, 'FG'] },
  seven2: { A: [0, 1, ''], B: [1, 0, 'A'], C: [1, 2, 'A'], D: [2, 0, 'B'], E: [2, 1, 'BC'], F: [2, 2, 'C'], G: [3, 1, 'DE'] },
  eight2: { A: [0, 0, ''], B: [0, 1, ''], C: [0, 2, ''], D: [1, 0, 'AB'], E: [1, 2, 'BC'], F: [2, 0, 'D'], G: [2, 1, 'DE'], H: [2, 2, 'E'] },
  nine: { A: [0, 0, ''], B: [0, 2, ''], C: [1, 0, 'A'], D: [1, 1, 'AB'], E: [1, 2, 'B'], F: [2, 0, 'C'], G: [2, 1, 'D'], H: [2, 2, 'E'], I: [3, 1, 'FG'] },
};
export const TOWNS = [
  { round: 0, plan: 'five', name: 'Bazaar Lane', rule: 'plain' },
  { round: 0, plan: 'seven', name: 'Station Road', rule: 'slowest' },
  { round: 0, plan: 'eight', name: 'Temple Tank', rule: 'twins' },
  { round: 0, plan: 'eight', name: 'Temple Tank, next day', rule: 'oiled' },
  { round: 1, plan: 'seven2', name: 'Lake View', rule: 'near' },
  { round: 1, plan: 'eight2', name: 'Fort Side', rule: 'near' },
  { round: 1, plan: 'nine', name: 'Grand Junction', rule: 'near' },
];
export const TOYS = ['tram', 'wheel', 'fire', 'elephant', 'mill', 'train', 'drummer', 'boat', 'rooster'];
export const TOY_NAMES = { tram: 'Tram', wheel: 'Big wheel', fire: 'Fire engine', elephant: 'Elephant', mill: 'Windmill', train: 'Steam engine', drummer: 'Drummer', boat: 'Boat', rooster: 'Rooster' };

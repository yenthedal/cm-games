// All numbers and words for Opening Night. Money is in thousands of rupees.
export const GAME_ID = 4;
export const SEED = 1; // fixed surprises, so every team can be compared
export const JOBS = [
  { id: 'A', name: 'Clear the old shop', short: 'the old shop is cleared', days: 3, max: 1, cost: 4, after: [] },
  { id: 'B', name: 'New wiring', short: 'wiring', days: 4, max: 2, cost: 6, after: ['A'] },
  { id: 'C', name: 'Build the kitchen', short: 'kitchen', days: 6, max: 2, cost: 9, after: ['A'] },
  { id: 'D', name: 'Furniture delivery', short: 'delivery', days: 8, max: 3, cost: 5, after: [] },
  { id: 'E', name: 'Paint the walls', short: 'painting', days: 4, max: 2, cost: 3, after: ['B'] },
  { id: 'F', name: 'Hire and train staff', short: 'staff', days: 6, max: 2, cost: 4, after: ['A'] },
  { id: 'G', name: 'Set up furniture', short: 'furniture', days: 2, max: 1, cost: 6, after: ['D', 'E'] },
  { id: 'H', name: 'Trial cooking', short: 'trial cooking', days: 3, max: 1, cost: 7, after: ['C', 'F'] },
  { id: 'I', name: 'Dress rehearsal', short: 'rehearsal', days: 2, max: 0, cost: 0, after: ['G', 'H'] },
];
export const RENT = 6;
export const LATE = 6;
export const DUE = 12;
export const STOPS = [0, 4, 8];
export const ROUNDS = [
  { seconds: 300, surprises: {
    4: { job: 'D', days: 2, act: 'truck', text: 'The furniture truck has broken down.' },
    8: { job: 'G', days: 2, act: 'parts', text: 'Wrong parts in the box. Four legs, all left.' },
  } },
  { seconds: 240, surprises: {
    4: { job: 'F', days: 3, act: 'staff', text: 'Two of the staff just quit.' },
    8: { job: 'E', days: 2, act: 'painter', text: 'The painter is sick.' },
  } },
];
export const LATER_STOP_SECONDS = 20;
export const STARS = [5, 10]; // within 5 of the best path: 3 stars. Within 10: 2 stars.

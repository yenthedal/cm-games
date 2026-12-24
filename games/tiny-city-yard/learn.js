// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Place the boxes so that people walk as few steps as possible.',
  tour: [
    ['#yard', 'Tap two boxes to swap them.'],
    ['#yarn', 'A string joins two places. The number is how many trips a day.'],
    ['#steps', 'Total steps. Lower is better.'],
  ],
  quiz: [
    ['Trips × distance, as small as possible. This is…', 'Site layout planning', 'Scheduling', 'Surveying', 'It decides where stores, cranes, sheds and roads stand.'],
    ['Cement goes 40 times a day to the mixer, pipes 3 times to the workshop. What stands close?', 'Cement and mixer', 'Pipes and workshop', 'Whatever came first', 'Most trips first. 40 trips × 10 m saved are 400 m each day.'],
    ['Fuel would save steps next to the canteen. You…', 'Keep it away and walk more', 'Put it there with a sign', 'Put it there at night', 'Safety distances come before steps. The layout is optimised only inside these limits.'],
  ],
  take: 'Count the trips before you place a store. And think what the site looks like next month.',
};

// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Bring every parcel to its letter in as few minutes as possible.',
  tour: [
    ['#table', 'The rings show the reach. Heavy parcels must stay inside the small one.'],
    ['#bar', 'The order of your parcels. Upper parcels come after lower ones.'],
    ['#mins', 'Every minute costs a coin, also when the bird turns empty.'],
    ['#go', 'Start when the order is set.'],
  ],
  quiz: [
    ['Heavy things only near the bird. A crane shows this in its…', 'Load chart', 'Logbook', 'Bar chart', 'The farther out the hook, the less it can lift. The chart gives the limit for each radius.'],
    ['A crane lifts 10 t at 10 m and 3 t at 30 m. A 6 t unit is needed at 28 m. What do you do?', 'Move the crane or split the unit', 'Lift slowly and carefully', 'Take off the hook limit', 'Above the chart a crane tips over or breaks. There is no careful way to do it.'],
    ['How do you save crane time without a second crane?', 'Fewer empty turns', 'Faster turns in wind', 'Longer lunch breaks', 'Loaded turns are fixed by the job. The empty ones depend only on your order.'],
  ],
  take: 'Choose the place of the crane by its load chart, then order the lifts so that the hook is seldom empty.',
};

// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Fill the floor before the loads go hard or the edges dry.',
  tour: [
    ['#bays', 'Tap the squares in the order the crew should fill them.'],
    ['#call', 'Call a truck. Each brings one load, and it needs time on the road.'],
    ['#radio', 'News from the road. Listen to it.'],
  ],
  quiz: [
    ['A crack between dried and fresh concrete is a…', 'Cold joint', 'Expansion joint', 'Shrinkage crack', 'The first part had already set, so the new part cannot join it. The spot is weak and leaks.'],
    ['The crew needs 20 minutes for a truck. How often do you call one?', 'About every 20 minutes', 'All at once, to be safe', 'Every 40 minutes', 'Trucks in a queue go hard. Long gaps let the edge set. The pace of the crew sets the pace of the trucks.'],
    ['The road gets slow. The drive takes 30 minutes instead of 15. What do you do?', 'Call earlier, at the same rhythm', 'Call two trucks each time', 'Call later', 'The time between trucks stays the same. Only the call moves forward by 15 minutes.'],
  ],
  take: 'Plan a pour backwards from the crew: its pace, then the drive, then the call.',
};

// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Bring as many leaves to the queen as you can, without a traffic jam.',
  tour: [
    ['#nest', 'Three chambers. Each moves only a few leaves in a turn.'],
    ['#gain', 'What this turn earned. Leaves that wait cost 1 each.'],
    ['#call', 'Choose how many leaves to call in now.'],
  ],
  quiz: [
    ['All leaves that are inside and not finished are…', 'Work in progress', 'Finished goods', 'Float', 'WIP costs money and space, and gets in the way.'],
    ['You call a new leaf only when one has left. This is a…', 'Pull system', 'Push system', 'Bonus system', 'In a pull system, finished work gives the signal. So the line cannot fill up.'],
    ['Ten flats are begun, none is finished. What is better?', 'Finish some before starting more', 'Start ten more, so everyone is busy', 'Split each crew over all flats', 'Open flats earn nothing and trades trip over each other. Less WIP brings the first keys sooner.'],
  ],
  take: 'Do not measure how busy people are. Count what is started and not finished, and set a limit.',
};

// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Serve as many hot dishes as you can with a small kitchen.',
  tour: [
    ['#rail', 'Orders slide along here. Tap one to start cooking.'],
    ['#crew', 'These are your cooks. The dots on a dish show how many it needs.'],
    ['#gain', 'Your earnings. Hot food pays full, cold food pays half.'],
  ],
  quiz: [
    ['You cooked some dishes early, so that the busy minutes needed fewer cooks. This is called…', 'Resource levelling', 'Crashing', 'Fast tracking', 'Levelling moves jobs inside their spare time, so the need for people never goes above what you have.'],
    ['Next week needs 14 masons, the week after only 6. You have 10. What do you try first?', 'Move jobs that have float into the quiet week', 'Hire 4 masons for one week', 'Ask 10 masons to work like 14', 'The total work is 20 mason-weeks, and that is exactly what 10 masons can do in two weeks. Only the peak has to move.'],
    ['Which job should you move first?', 'One with float and a big crew', 'One on the critical path', 'The smallest job', 'Moving a job with float does not delay the end. A big crew takes away most of the peak.'],
  ],
  take: 'Look at people per week before you hire. Flatten the peak with the float you already have.',
};

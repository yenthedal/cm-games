// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Stop tomorrow’s accidents at their cause.',
  tour: [
    ['#cards', 'Four things nearly went wrong. The number is what each will cost.'],
    ['#why', 'Ask why, for 3 coins. It shows the cause behind a card.'],
    ['#fix', 'A patch stops one thing. A repaired cause stops all above it.'],
  ],
  quiz: [
    ['You asked why, and then why again. This is…', 'Root cause analysis', 'Blame analysis', 'Quality control', 'It goes from the event down to what made it possible. A common way is the 5 whys.'],
    ['A brick fell and hit nobody. What do you do?', 'Report it and look for the cause', 'Nothing, nobody is hurt', 'Send the mason home', 'A near miss is a free warning. Next time, somebody stands there.'],
    ['“The worker was careless.” Is this a good root cause?', 'No, ask what made the mistake easy', 'Yes, now train him', 'Yes, close the report', 'With another person on the same bad scaffold it happens again. Look for what you can change.'],
  ],
  take: 'When many arrows come from one place, repair that place. Blaming a person closes the report, not the hole.',
};

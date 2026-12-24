// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Give Golu as many naps as you can, without finishing late.',
  tour: [
    ['#rows', 'Every bar is a job. Slide it to the right to start it later.'],
    ['#golu', 'Golu sleeps in the gaps you make.'],
    ['#total', 'Naps won, minus the price of finishing late.'],
  ],
  quiz: [
    ['Golu’s naps were the time a job could wait without hurting the end. Planners call it…', 'Float', 'Overtime', 'Lag', 'Total float is the time a job can slip without delaying the project. Lag is a fixed wait between two jobs.'],
    ['Two jobs in a row share 4 days of float. The first crew uses all 4. What has the second crew left?', 'None', 'Still 4 days', '2 days', 'Float belongs to the path, not to the job. The first one to be late can spend it for everybody.'],
    ['The plasterer has 6 days of float and asks to start 5 days later. What is a good answer?', 'Yes, and warn the crews behind him', 'No, every delay is bad', 'Yes, and tell nobody', 'Using float can be smart, for example to share a crew. But everybody on that path must know that only one day is left.'],
  ],
  take: 'Float is not free time. It is a shared reserve: know who owns it, and say when it is used.',
};

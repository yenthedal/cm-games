// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Ask the judge for the right days. Not one too few, not one too many.',
  tour: [
    ['#news', 'What happened on each day, and who caused it.'],
    ['#days', 'Tap the days you want to ask for.'],
    ['#spare', 'Spare days of a side job. They are used up first.'],
    ['#notice', 'Was a letter sent in time? Without it, no day.'],
  ],
  quiz: [
    ['You asked for more days because the trouble was not yours. The contract calls it…', 'Extension of time', 'Liquidated damages', 'Retention', 'An EOT moves the finish date and so protects you from paying damages for these days.'],
    ['Drawings came 6 days late for a job with 4 days of float. How many days do you claim?', '2', '6', '10', 'The first 4 days only use up float. The finish moves by 2.'],
    ['The client is late with the site. What do you do on that same day?', 'Send a written notice', 'Remember it for the final meeting', 'Work slower, to show the damage', 'Many contracts give no time without an early notice. A good claim starts with a dated letter.'],
  ],
  take: 'Three questions for each lost day: whose risk, did it move the end, and is there a notice?',
};

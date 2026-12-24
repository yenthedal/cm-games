// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Get the important words through three clerks.',
  tour: [
    ['#form', 'Write up to 8 words here. Each costs 2 coins.'],
    ['#desks', 'Three clerks, one after the other. Read what each one does.'],
    ['#bank', 'The words you can use, with their value.'],
    ['#go', 'Send it.'],
  ],
  quiz: [
    ['With each clerk something was missing. On a project this is…', 'Information loss', 'A variation', 'Scope creep', 'Each handover loses a little, though nobody lies.'],
    ['You repeated an important word to be safe. This is…', 'Redundancy', 'Rework', 'Overdesign', 'A second copy costs a little and saves the message. On site: a drawing and a sentence and a call.'],
    ['You tell the foreman: “Pour C30 on level 3, not level 2.” How do you check that it arrived?', 'Ask him to repeat it', 'Say it louder', 'Ask “clear?”', 'Repeating back shows what has arrived. Nearly everybody says yes to “clear?”.'],
  ],
  take: 'Fewer desks, important things first, and ask for the message back.',
};

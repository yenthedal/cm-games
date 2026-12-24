// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Let the music sound right, without sending too many pages.',
  tour: [
    ['#score', 'Four musicians. An old page costs the number under the note.'],
    ['#look', 'Look at all pages for 4 coins, or send a new one for 4.'],
    ['#go', 'Or press Play and listen.'],
  ],
  quiz: [
    ['One place where everybody finds the current drawing is a…', 'Common data environment', 'Group chat', 'Site diary', 'The CDE is described in ISO 19650. Each file has a status, a version and a history.'],
    ['A drawing arrives by chat: “final_new2.pdf”. What do you do?', 'Check the version in the shared place', 'Build it, it says final', 'Print it for everyone', 'Files in chats have no status. “Final” is a name, not an approval.'],
    ['Why does the CDE mark files “for information” and “for construction”?', 'So nobody builds from a draft', 'To have more folders', 'To hide mistakes', 'Sharing early is good, but only an approved version may be built.'],
  ],
  take: 'Before you build: which revision is this, and where did I check it?',
};

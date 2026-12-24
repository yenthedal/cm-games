// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Buy the good crates and send back the bad ones.',
  tour: [
    ['#crate', 'Tap mangoes to taste them. Each taste costs.'],
    ['#count', 'How many were sweet or sour so far.'],
    ['#back, #buy', 'Then decide for the whole crate.'],
  ],
  quiz: [
    ['You judged a crate by a few mangoes. This is…', 'Acceptance sampling', 'Full inspection', 'A trial mix', 'Used where testing all is too dear or destroys the thing, like concrete cubes.'],
    ['A good batch is rejected because of an unlucky sample. Who loses?', 'The producer', 'The buyer', 'Nobody', 'That is the producer’s risk. The buyer’s risk is a bad batch that gets accepted. Every plan balances both.'],
    ['Which concrete truck should the cubes come from?', 'One chosen by chance', 'The one the supplier suggests', 'The first, it is the freshest', 'A sample tells about the batch only if every part had the same chance. Never let the seller choose.'],
  ],
  take: 'Write the rule before you test: how many samples, how many failures, chosen by chance.',
};

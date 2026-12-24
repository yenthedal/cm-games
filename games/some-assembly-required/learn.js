// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Get the furniture upstairs for the lowest cost.',
  tour: [
    ['#plan', 'Boxes joined by screws. Tap a screw to fix it at home.'],
    ['#limit', 'A piece heavier than this does not go up.'],
    ['#up', 'Each piece carried up costs 4, big or small.'],
    ['#go', 'Carry it when you are happy.'],
  ],
  quiz: [
    ['You fixed parts at home and carried big pieces. In building this is…', 'Prefabrication', 'Demolition', 'Just in time', 'Parts are joined in a workshop and come as modules.'],
    ['What usually decides how big a module can be?', 'Crane, truck and gate', 'The colour of the module', 'The age of the workshop', 'Weight and size limits on the way decide. So look at the road and crane before the design.'],
    ['Which joints belong into the workshop?', 'The slow and difficult ones', 'The easiest ones', 'None, joints belong on site', 'Difficult work is cheaper, safer and dry in a workshop. Leave the simple joints for the site.'],
  ],
  take: 'Ask where to cut, not only “factory or site”. Expensive joints inside, easy joints outside.',
};

// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'Finish as many houses as you can around the rainy weeks.',
  tour: [
    ['#view', 'These are your houses. Walls first, then the roof, then the inside.'],
    ['#acts', 'Choose which house to work on this week.'],
    ['#cloth', 'A big cloth costs 20 and keeps one house dry for a week.'],
    ['#week', 'Watch the calendar. Rain is coming.'],
  ],
  quiz: [
    ['You put a roof on before the rain and kept the inside for later. This is…', 'Seasonal planning', 'Value engineering', 'Overtime planning', 'Work that hates rain goes into dry weeks. Work under a roof waits for the wet ones.'],
    ['Six weeks to the monsoon. Which one matters most?', 'Get the roof closed on one block', 'Start the walls of three blocks', 'Finish the painting of the lobby', 'A closed roof gives you dry work for the whole season. Three open blocks give you three wet stops.'],
    ['In June, earthwork on your site gets half as much done per day. How do you plan it?', 'Use a weather calendar with fewer working days', 'Keep the dry rate and hope', 'Leave June out of the plan', 'Schedules can hold a calendar for each kind of work. Then the late weeks are visible today, not in June.'],
  ],
  take: 'Mark “closed before the rain” in the plan as a milestone, and count back from it.',
};

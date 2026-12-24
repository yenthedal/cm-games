// Words for the guided start and the last pages. In each question the first answer is the right one; the screen mixes them.
export default {
  goal: 'See every wall with as few photos as you can.',
  tour: [
    ['#plan', 'Tap footprints to place your camera.'],
    ['#plates', 'Each photo costs 9. Each wall piece seen earns 3.'],
    ['#go', 'Develop the photos. Coming back costs 15.'],
  ],
  quiz: [
    ['Choosing where a laser scanner stands is…', 'Scan planning', 'Triangulation', 'Rendering', 'As few positions as possible, but each surface seen from close and not too sideways.'],
    ['Two scans share almost nothing. What is the problem?', 'The computer cannot join them', 'The file is too small', 'The colours differ', 'Registration needs overlap or targets seen from both places.'],
    ['A wall is seen, but at a very flat angle. The points are…', 'Few and poor', 'Better than from the front', 'The same', 'At a flat angle the laser spot is stretched and points lie far apart. Seen is not the same as measured well.'],
  ],
  take: 'Plan the positions on the drawing first. The most expensive scan is the one for which you come back.',
};

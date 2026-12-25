# Art direction

**Why this exists:** 60 games that look alike feel like one long quiz. Each game must look as if a different small studio made it.
**How it works:** games share hidden code only. Each has its own world, colours, lettering, layout, movement and sound.

Read the rules below and only the row for the game being built.

## What is shared, and what is not
- **Shared:** timer logic, seeded events, scoring, result codes, sound player, mute, accessibility checks
- **Never shared:** colours, fonts, buttons, cards, backgrounds, screen layout, transitions, celebrations
- `shared/theme.css` may hold only resets and accessibility rules

## Avoid the generic AI look
Do not use:
- Purple, blue or pink gradients, glowing blobs, glass panels, or dark screens with neon accents
- Rounded white cards in a grid, pill buttons everywhere, or the same soft shadow on everything
- Emoji as artwork, or default icon sets
- Default fonts such as Inter, Roboto or Poppins
- A centred title, subtitle and big button on an empty background
- Faceless smooth cartoon people
- Cheerful filler text such as "Unlock your potential" or "Embark on a journey"

Do this instead:
- Start from a real material or place: paper, chalk, wood, tin, cloth, a street, a shop
- Make the game world fill the screen. Controls are objects in that world, such as a price tag, lever or stamp.
- Choose 4 or 5 colours taken from that place, with one strong accent
- Pick lettering that belongs there, using open-licence fonts saved in the repo
- Allow small imperfections: uneven lines, texture, slightly tilted objects
- Add 3 small details that players discover by accident, such as a cat that wakes when tapped
- Use Indian streets, shops, weather, names and food naturally, without caricature
- Write short, dry, funny text in the voice of a character in the game

Do not copy the look, characters or sounds of any known game, film or brand.

## Where artwork comes from
Code-drawn shapes alone often look generic. Use, in this order:
1. **Our own material:** site photos, textures, scans and hand sketches, placed in `art-source/`
2. **CC0 or open-licence art**, listed in `CREDITS.md` with its source and licence
3. **Code-drawn SVG or canvas**, following the style row below

Photos must not show recognisable faces, company names or confidential sites without permission.

## Styles for the first batch
| # | Game | World | Look | Movement and win moment |
|---|---|---|---|---|
| 4 | Opening Night | A corner café on an Indian street | Cut-paper layers, visible paper grain. Brick red, cream, leaf green, brass. Hand-painted signboard lettering | Paper pieces slide and fold. The shutter rolls up and the street fills |
| 2 | Domino City | A tin-toy town on a wooden table | Painted metal, scratches, wind-up keys. Mustard, teal, tin grey | Mechanical clicks. The whole town runs like clockwork |
| 11 | Bid Battle | A noisy market auction | Bold block-print posters in 3 inks, slightly misaligned. Red, black, raw paper | Stamps slam down. The winning poster is pasted on a wall |
| 27 | Parade of Trades | A board game on a tea-stained table, from above | Real wood, card and dice, soft window light | Dice roll with weight. Pieces march around the board |
| 30 | Concrete Clock | A site at dawn | Chunky pixel art with few colours. Orange sky, grey, safety yellow | Fast, snappy frames. The crew dances in pixels |
| 35 | Hazard Hunt | A busy cutaway building | Detailed ink drawing on cream paper, with one red marker | Slow pan with a magnifier. Red circles turn into a finished comic page |
| 51 | Treasure Below | A garden and the soil beneath it | Clay and soil textures, as if modelled by hand. Ochre, rust, moss | Soil crumbles in steps, like stop motion. The treasure pops out |
| 59 | Five Owners, One Road | A meeting around one street map | Vintage transit-map lines. Five strong line colours on off-white | Lines draw themselves. The full map lights up line by line |
| 3 | Lazy Genius | An afternoon on an embroidered cloth | Kantha-style stitching on indigo cloth. Cream, madder red, turmeric and leaf thread | Patches slide and tug on threads. Knots burst. Stitched flowers fly up |
| 5 | Kitchen Rush | A wedding kitchen printed on a matchbox | Matchbox-label print. Red, bottle green and yellow flat inks on card, with thick outlines | Orders slide on a rail in real time. Cooks stir and lids rattle. Dhol beats |
| 10 | Not Enough Tiles | An old house floor, seen from above | Handmade cement tiles in teal, plum, mustard and cream. Old cinema lettering | Rows slide and click. Tiles drop in and crack. The win tiles the whole screen |
| 12 | Broke Billionaire | A builder’s red cloth account book | Engraved banknotes and iron cash box on blue-ruled paper. Oxblood, ink blue, brass. Old book lettering | Stamps slam, pages slide away, ink bars grow. A moth lives in the empty box |
| 14 | Walk Away | A hill road on an old linen postcard | Flat printed bands of mint, butter and peach with a woven texture. Script and slab lettering | The car climbs along the road, cards flip over it, and balloons rise at the end |
| 17 | Hot Potato | A shadow-puppet show at night | Black leather puppets with punched holes and stained panels, on a lamp-lit amber cloth | Puppets sway on sticks, a hot potato flies between them and bursts. Hand drum and reed pipe |
| 22 | Long Way Home | A stamp album from 1932 | Engraved two-ink stamps with perforated edges, postmarks, airmail stripes. Dark blue, red and paper | Postmarks thud down, ships cross a small sea, and the house grows part by part |
| 24 | Storm Shield | A school blackboard | Double chalk lines with dusty gaps on dark green, in a wooden frame. Yellow, pink and blue chalk | A chalk cloud crosses the board, lightning is drawn on, umbrellas open. Chalk taps and a recorder |
| 28 | Tiny City Yard | Cardboard on a desk, seen from above | Corrugated card, masking tape, felt pen, coloured string. Brown, cream and black | Boxes snap and swap, small dots walk the paths, and tape locks the plan. Knocks, ripping tape and a kazoo |
| 31 | Dig and Haul | The painted back of a truck | Flat enamel red, yellow, green and sky with thick outlines. Lotus, peacock and tiger. Fat lettering | Trucks drive, wait and tip in a loop while the hill shrinks. Pressure horns with tunes, and a drum |
| 39 | One Bad Mango | A fruit-crate label | Deep blue with rays, orange mangoes, fat letters with hard shadows, pine boards | A crate slides in, mangoes are bitten open and show a face, an aunt nods or winces. Marimba and wood |
| 45 | Every Last Corner | A cyanotype album from 1887 | Prussian blue sun prints, white ferns, old book type. Tea-brown only for what was missed | Cameras drop on footprints, the plate flashes, light spreads from each camera. Shutter clicks and a music box |
| 49 | Less Smoke, Please | A charcoal drawing with one green | Three rough passes for every line, rubbed greys, scribbled clouds on cream paper. Green only for living things | Scribbled smoke drifts, weak floors squash and crack, washing on the line gets cleaner. Bass and brushes |
| 53 | Ghost Lines | A scraperboard picture | White knife scratches on black ink, storybook lettering, one ochre for the player | The cart uncovers the picture, an arch follows the finger, holes are cut down. Drips with echoes, an owl and a flute |
| 57 | Peek Hole | A school graph notebook | Pale green squares, red margin, ballpoint blue, red and green, stickers, a schoolchild’s hand | Holes pop open, wrong stories fade, water pours and a paper boat sails. Recorder, desk drum and school bell || 1 | Wedding in 10 Days | A rangoli courtyard, seen from above | Bright powder and rows of rice-flour grains on red clay tiles. Festive rounded letters | Powder patterns grow from the middle, jobs swap places, days turn green one by one. Dholak, cymbals and a reedy shehnai |
| 6 | Rail Rider | A railway platform with enamel boards | Glossy yellow signs with chipped corners, thick black frames, white tiles, signal red and green. Heavy Indian signboard letters | Painted lines slide sideways, small trains run along the track, red lights pop up. Horn, wheels, bell and harmonium |
| 7 | Lucky Dates | A parrot fortune-teller on the pavement | Green printed cloth, glass marbles, a tear-off calendar with fat black numbers and red Sundays | A parrot swings, marbles hop out of rows, calendar days are crossed out. Plucked strings, glass and squawks |
| 15 | Time Machine Money | An old space comic | Newsprint with printed dots in red, teal and yellow, thick ink panels, loud capitals | Coins slide back along the years and shrink, bursts pop with words. Wobbling saw, ray guns and a cheap organ |
| 16 | Rescue the Project | A river steamer yard, printed in two inks | Teal and orange on rough paper, overprint nearly black, slightly off register. Crate stencil letters | Boats crawl along a river strip, bars fill, smoke puffs. Pistons, telegraph bell, horn and accordion |
| 26 | Butterfly | A dark stone hall with a stained-glass window | Ruby, deep blue, green, amber and brown glass with thick black lead, each colour with its own grain. Round old letters | Panes shatter in waves, the evening shines through, a butterfly folds its wings. Ringing glass, a lead hammer and a small organ |
| 29 | Crane Master | Folded paper on a brown cutting table | Facets in white, vermilion, sage, mustard and slate, printed grid of the cutting mat, heavy geometric letters | A paper bird turns with a long arm, parcels swing on its tip and snap into place. Paper folds, wood blocks and thumb piano |
| 38 | Pass or Break | A pottery yard in Jaipur | Chalk white tiles, one cobalt brush, turquoise borders and a little yellow. Round brush letters | A pot grows from clay to blue glaze, shakes when it is broken, and joins the shelf. Knocks on pots, a kiln and a santoor |
| 52 | Tool Shop | A page from an old mail-order catalogue | Black engravings with hatched shadows on cream paper, double rules, fat display letters, one red ink | Stamps land on each job, the page turns, coins ring. A brass till, a rubber stamp and a barrel organ |
| 56 | Colour Code | A street from above | Dark asphalt, worn road paint, five very bright spray colours with signs, stencil capitals | Paint follows the finger, a digger jumps in and bites, rain washes marks away. Rattling cans, diesel and a clay-pot beat |
| 8 | Monsoon Race | A red mud wall, painted in white | Rice-paste white on red earth: circles, triangles and thin lines, after Warli wall painting. Quirky brush letters | Figures hop and dance in a spiral, rain falls in short strokes, open walls melt. A gourd pipe, a big drum and frogs |
| 9 | Guess the Price | A fair at night | Red painted boards edged with warm bulbs, painted animals and rides, dark green sky. Fat signboard letters with bulbs in them | The net shakes, a star falls on the real price, balloons rise. A steam organ, a bell and a crank |
| 19 | Three Wishes | A page from a book of miniatures | Lapis, rose, sage and gold with brown outlines, a frame of flowers, curled clouds. Round calligraphy lettering | The genie sways in his smoke, crossed lines turn red and shake, flowers fall. Plucked strings, a reed pen and a gong |
| 33 | Promise Keeper | A family fridge | Mint enamel, chrome and a rubber seal, plastic toy letters, fruit magnets, torn notes in many papers | Magnets snap on, notes slip when a promise breaks, toy letters jump. Clicks, an old telephone, a pressure cooker |
| 36 | Stop the Fall | A silent film | Black, white and warm greys only, painted sets, scratches and film holes, title cards with thin double frames. Lettering from 1909 | The hero walks, falls and gets up take after take, marks fill below the film, hats fly at the end. An upright piano, a slide whistle and the projector |
| 40 | Grandma Says No | Everything is knitted | Small V stitches on every shape, dashed yarn edges, wooden buttons. Oatmeal, mustard, moss, brick and teal. Soft round capitals | Visitors shuffle in, hop into the house or shuffle away, wool balls bounce at the end. Needles, slippers, a door bell and an accordion |
| 41 | Elbow Room | Neon on a brick wall at night | Tubes of red, amber, green and warm white light with a white heart and soft glow, dark bricks, letters as in a shop sign | Tubes slide between layers, the switch falls, the sign glows or sparks and flickers. Transformer hum, glass and a square-wave tune |
| 50 | Cheap Today | A house brochure from the 1950s | Cream paper, flat turquoise, butter, coral and charcoal, thin ink lines, star bursts, a low modern house and chrome script | The house builds itself from dashed lines, years run past and things break with a bang. Vibraphone, brushes and double bass |
| 54 | How Sure Are You? | An old card table | Green cloth, ivory cards, black ink with red and gold. A barber, a postman and a maid drawn as court cards. Bookish lettering | Cards are dealt, turn over and fly at the end. Paper snaps, chips click and a harpsichord comments |
| 58 | Thread the Pipe | An old mobile phone | A screen of 84 by 52 dots in two greens, everything drawn in dots, a grey case with pale rubber keys and one red one. Dot-matrix letters | The snake grows square by square, water pulses through it, dotted snakes cross the screen at the end. One-voice square-wave beeps |
| 13 | Rent an Elephant | Block print on cotton | Madder red, black and ochre stamps on unbleached cloth, patterns cut out of each figure, a border of leaves | Stamps thump down, squares fill, a band of ochre walks through the weeks, flowers fall at the end. Dhol, brass and elephant bells |
| 18 | Not My Fault | A small-town newspaper | Black ink on grey paper, halftone pictures, a blackletter masthead and very serious headlines. One red stamp | Days are marked with a pen, the hammer falls, the judge changes his face, newspapers fly at the end. Typewriter, press and a goat |
| 20 | Pick Your Partner | A constructivist circus poster | Red, black and cream only, heavy capitals, diagonals, heads made of circles and wedges, half in shadow | Two trapezes swing, the acrobat turns in the air and is caught or bounces in the net, paper shapes shoot from both sides. Circus organ, snare roll, telephone |
| 21 | Just One More Thing | Wax crayon on sugar paper | Dark grey-green paper, zigzag wax fills that miss the line, a king and a castle as a six-year-old sees them | New things grow out of the ground with a bounce until the castle is crowded, the king changes his face, scribbles fall at the end. Recorder, toy drum and a kazoo king |
| 23 | Here Be Monsters | An old sea chart | Brown ink on stained parchment, faded green and red, compass lines, monsters drawn by somebody who only heard about them | A small ship sails from monster to monster, they rear up or sleep, a lost ship turns and sinks, gulls fly past at the end. Concertina, ship’s bell and groans from below |
| 25 | Rainy Day Jar | Watercolour on rough paper | Loose washes in slate, mango, lime and chilli with thin pen lines, a hill shop with a red roof, a glass jar with coins | Pots land on the shelves, the coin jar empties and fills, rain falls through the whole picture, colour spots bloom at the end. A santoor, glass, water drops and a frog |
| 32 | Ant Traffic | A nest cut open | Terracotta soil with pebbles and roots, pale tunnels, black ink ants, and leaf green as the only bright colour | Ants march from chamber to chamber, squeeze and pile up, sand and stones fall, a long ant parade crosses the screen at the end. Tiny feet, a thumb piano and crunching leaves |
| 34 | Some Assembly Required | A furniture manual | Even black lines on white, one mint green, numbers in boxes, exploded drawings with dashed lines, and a duck with a hex key | Screws turn, pieces join with a green bridge, the exploded drawing closes into a cupboard, screws fly up at the end. A ratchet, wood, a whistled tune and quacks |
| 37 | Nearly | A pulp mystery cover | Mustard, blood red and night green, a detective with a hard shadow, slab letters, cards on a wall joined by red string | Strings shoot from card to card, repaired threads turn green, the light goes out and the crashes come. Searchlights at the end. Walking bass, muted horn and one dramatic organ chord |
| 42 | Build It Backwards | A home video tape | Black plastic, a cream label with warm stripes, marker handwriting, a picture with scan lines, blocky screen text | Parts are sucked up and skewed as in rewind, then the whole building drops back in at play speed. Tape spills at the end. Motor, clunky keys, rewind squeal and a cheap keyboard tune |
| 43 | Wrong Version | A printed music score | Cream paper, sage green cover with an ornamental frame, black engraving, Bodoni, four staves with one bar per evening, a red pencil | Notes ring softly when right and jar in red when wrong, pages rain down at the end. Flute, violin, tabla and trombone play a phrase, or the wrong key |
| 44 | Pass It On | A telegram office | Buff form with red lines, wide slab letters, white tape with typed capitals, a green counter with nine clerks, brass | Words stick on as tape, are struck out and fall at each desk, paper tape rains at the end. Morse, typewriter, tearing paper and a counter bell |
| 46 | Almost Ready | A courtyard floor from above | Dark red earth, powder in white, turmeric, vermilion and green, brush letters, dotted lines, helpers seen from above | Petals bloom in one by one, footprints walk in with the guests, powder flowers burst at the end. Falling powder, bangles, a brass bowl, hand drum and a goat |
| 47 | Secret Agendas | 1960s spy film titles | Black, bone, orange and turquoise, cut paper, tilted blocks, circles inside circles, silhouettes with hats, tall gothic capitals | Circles open and close like an iris, agents nod or turn away, targets bloom at the end. Twangy guitar, double bass, bongos and two sure trumpets, own tune |
| 48 | Crew Chemistry | A school science wall chart | Faded canvas on wooden rods, dull orange, water, sand and leaf tints, thick black outlines, slab capitals, people as elements with symbols | People slide over the table to swap, lines turn thick or dotted, the tables shake and bubble, element bubbles rise at the end. Bubbles, glass, chalk and a borrowed xylophone |
| 55 | Old Map, New City | Tracing paper on a drawing table | Pencil houses with hatching, a cut through the ground, tracing paper with four coloured pencil lines, tape, handwriting of an architect | The tracing sheet slides on, holes open downwards, the pipe pops up, spirals are scribbled at the end. Pencil, paper, a spade and a mandolin |
| 60 | City Memory | A slide show in a dark room | Dark brown room, cardboard slide mounts, flat 1970s orange, teal and cream, a cut through the street, round display letters | Slides rush in and come into focus, a badly known pipe is blurred, the road is lifted at the end. Tray clacks, a small organ, a drill |

For each later game, add a row before building. It must differ from every existing row in at least 4 of these: material, colours, lettering, camera view, movement, sound.

## The hub
The hub is not a grid of cards. It is an illustrated street where each game is a different shop or building in its own style. It also has a plain list view for quick access and screen readers.

## Style check before coding the screens
1. Make one still picture of the main play screen as `style-test.html`
2. Stop and wait for approval
3. Build the other screens only after approval

## Final check
- [ ] With the title hidden, could anyone mistake it for another game here?
- [ ] Is anything from the "do not use" list visible?
- [ ] Is the main object readable on a phone and from the back row?
- [ ] Are all artwork, fonts and sounds listed in `CREDITS.md`?

/* The Archive: projects and other works in one list. Posters and illustrations are in js/gallery.js. The formal projects come from js/projects.js and link to their own pages;
   the other works are below and have a page each at #archive/<id>.
   cut    cover: the original picture with its background (Kevin, 2026-12-28); only CAD drawings, logos and plain line work stay without one
   type   what it is, in a few words; kinds decide the filter: object | code | installation
          One entry is one work. A kind of work is a filter, never an entry.
   figs   the real photos, videos and screenshots, in order
          { img } or { video, img }, with cap and alt ;
          { run, img } runs in the page: a name in play/, or the address of another page. ask: 'sound' | 'start' waits for a click;
          shape: [w, h] when the picture has other proportions, least: the width the other page needs ; small:true puts figures side by side
   facts  extra lines for the left column; links [[label, url]]
   To remove a work, delete its entry here and its media in assets. */
export const ARCHIVE_INTRO = 'Projects, course work and experiments in one list. Posters and illustrations have their own page, the <a href="#gallery">Gallery</a>.';

export const KINDS = [['', 'All'], ['object', 'Objects'], ['code', 'Code and screen'], ['installation', 'Installations']];

/* How the formal projects appear in the list */
export const PROJECT_ROWS = {
  'tabletop-os': { type: 'Interactive game table', kinds: ['object', 'code'] },
  'stack-anyway': { type: 'AI design workbench', kinds: ['code'] },
  robocam: { type: 'Robot webcam', kinds: ['object'] },
  'co-stroke': { type: 'AI drawing tool', kinds: ['code'] },
  fall: { type: 'Four-player arcade cabinet', kinds: ['object', 'installation'] },
  waterfall: { type: 'Mechanical automaton', kinds: ['object', 'installation'] },
  'dont-be-too-close': { type: 'Interactive installation', kinds: ['installation'] },
  realinker: { type: 'Mixed-reality controller', kinds: ['object'] },
  'board-game-assistant': { type: 'Interactive game table', kinds: ['object', 'code'] },
  'game-controller-panel': { type: 'Car control panel', kinds: ['object'] },
  containight: { type: 'Lamp', kinds: ['object'] },
  'candle-holder': { type: 'Candle holder', kinds: ['object'] },
  'sustainable-memory': { type: 'Interactive installation', kinds: ['object', 'installation'] },
  'reverse-slingshot': { type: 'VR controller', kinds: ['object'] },
};

const ICM = 'Introduction to Computational Media, NYU ITP';
/* Process blogs on Notion. Link only pages that are public. */
const blog = page => ['Process blog', `https://quilted-value-83d.notion.site/${page}`];
const ICM_BLOG = blog('Intro-to-Comp-Media-2680213a130b80418356ec95f4c3a21e');
const SHADER = 'It’s Shader Time, NYU ITP';
const box = id => ['Open in CodeSandbox', `https://codesandbox.io/p/sandbox/${id}`];
const template = (id, name) => `<a href="https://codesandbox.io/p/sandbox/${id}">${name}</a>`;
const p5 = id => `https://editor.p5js.org/StonesGate604/sketches/${id}`;

/* In list order, newest first within a year. Works without a certain year have year: '' and a when: line. */
export const WORKS = {
  trap: {
    title: 'Tap & Trap', year: '2026', type: 'Board game', kinds: ['object'], cut: 'cover-trap', course: 'GDPC, NYU ITP',
    text: 'A board game for two teams of two. You can see where a trap lies, but not what it does, so every turn asks whether the short way is worth the risk.',
    facts: [['With', 'Simon Deng, Jerry Zhao'], ['Status', 'Prototype built and playtested']],
    links: [['Rulebook (PDF)', 'assets/doc/tap-and-trap-rulebook-en.pdf']],
    look: 'vfc tap', parts: [
      { h: 'Four corners, two teams', layout: 'plan', p: ['Four players, two against two. Everyone starts in a corner and heads for the opposite one. <strong>As soon as one player arrives, the whole team wins.</strong>', 'On the way you plan a route over a changing board, collect cards, and set secret traps to slow the other team down.'], figs: [{ img: 'arc-trap', at: 'm6', cap: 'Playing with the board, tiles and cards.', alt: 'Hands move pawns on a white modular board with coloured tiles, surrounded by cards and tokens' }] },
      { h: 'Play a round', layout: 'plan', p: ["The tiles, letters and board come from our CAD files. <strong>You play Blue and Green against the computer.</strong> Choose a space with a dot to move, or a card to play it. Purple spaces give you a trap to set, pink tiles with a letter are traps that lie there already. Drag to turn the board.", '<a class="get" href="assets/doc/tap-and-trap-rulebook-en.pdf" download>Download the rulebook</a> <small>PDF, 6 pages, 1.6 MB</small>'], figs: [{ diagram: 'trap-game', alt: 'The game in 3D, to play against the computer' }] },
      { h: 'Every step has a price', layout: 'plan', p: ['A turn gives you four Action Points (AP). <strong>The terrain decides how far they take you:</strong> plain ground is cheap, mountains and rivers cost more. Points you do not use are lost.', 'Coloured spaces draw a card from one of three decks. The light blue ones are respawn points: enter one, and you come back there after dying.'], figs: [{ diagram: 'trap-board', at: 'm8', alt: 'The starting board, 14 by 14 spaces, with a key of the eight kinds of space' }] },
      { h: 'Cards that change the board, or your turn', layout: 'plan', p: ['<strong>Event cards change the board for everyone.</strong> Floods turn the corners into rivers, an eruption turns every river into lava. Chance cards belong to the player who draws them, to use at once or keep.'], figs: [{ diagram: 'trap-decks', alt: 'The seven Event cards and the eight Chance cards' }] },
      { h: 'Secret traps', layout: 'plan', p: ['<strong>Everyone sees where a trap lies. Only the team that set it knows what it does.</strong> Two colours to tell apart: purple is where you collect a trap, pink is a trap that somebody has set.', 'Some traps kill at once, some cost points or a round. The Decoy Mine does nothing at all, so not every trap you see is dangerous.'], figs: [{ diagram: 'trap-steps', alt: 'How a trap works, in four steps' }, { diagram: 'trap-traps', alt: 'The twelve Trap cards, face down' }] },
      { h: 'From concept to paper prototype', layout: 'plan', p: ['We wanted to combine the planning of chess, the dice of tabletop role-playing games and the uncertainty of drawing cards in Monopoly. <strong>Our question: how do players choose between a safer route and a faster one that may be dangerous?</strong>', 'The first version had 8 × 8 spaces, three Action Points and five health points. Grid paper, sticky notes, dice and coloured blocks let us change the rules without rebuilding the game. Then the board grew to 14 × 14, with room for more routes and traps, and the game became two against two.'], figs: [{ img: 'arc-trap-4', at: 'l4', cap: 'The first version, 8 × 8 spaces.', alt: 'A small paper board with dice, coloured blocks and handwritten cards' }, { img: 'trap-paper', at: 'r4', cap: 'The larger board, still on paper.', alt: 'A large paper board with coloured paper for hills, water and special spaces' }] },
      { h: 'What the playtests changed', layout: 'plan', p: ['We played the paper version in class. The discussion after the second playtest raised questions about pace, fights, where traps may go, and how to see that the terrain has changed.'], figs: [{ diagram: 'trap-changes', alt: 'Four decisions after the playtests' }] },
      { h: 'Less to remember', layout: 'plan', p: ['<strong>Each kind of space has one colour, and the cards follow it</strong>, so you find the right deck quickly. Colour is never the only sign: symbols, words, arrows and costs are engraved in the tiles.', 'What you would have to keep in your head is on the table instead. Letters connect a trap with its card, and every tile sits in its own recess in the board.'], figs: [{ img: 'trap-cad-tiles', at: 'l4', cap: 'Engraved tiles.', alt: 'CAD drawing of eight square tiles with letters and words' }, { img: 'trap-cad-base', at: 'r4', cap: 'A module of the board, with recesses.', alt: 'CAD drawing of a flat base with rows of square recesses' }, { img: 'trap-cad-jump', at: 'l4', cap: 'Jump tile, with a direction.', alt: 'CAD drawing of a square tile with an engraved arrow' }, { img: 'trap-cad-mountain', at: 'r4', cap: 'Mountain tile, with its cost.', alt: 'CAD drawing of a square tile with a mountain and the number minus two' }] },
      { h: 'Deciding without knowing', layout: 'plan', p: ['Behind the game is ambiguity aversion: people tend to prefer a choice with a predictable outcome. <strong>A trap you can see but not read makes you choose between the short way and a detour that costs more points.</strong> Losing progress can feel costly too, most of all close to the goal.', 'Our playtests guided the design, they did not measure this. A next step would be to play the same position twice, with the effects hidden and shown, and to record which route players take, how long they think, and why.'] },
    ],
  },
  rain: {
    title: 'A Cup of Rain', year: '2026', type: 'Light object', kinds: ['object'], cut: 'play-rain', course: 'Connected Devices, NYU ITP',
    text: 'A beaker of light that shows how much rain is forecast for New York. More rain means more lights. Tilt it and the light runs like water.',
    facts: [['Made with', 'Arduino, LED matrix, 3D print']],
    plan: true, figs: [{ video: 'play-rain', img: 'play-rain', at: 'c8 r2', cap: 'Tilt test with an earlier version of the code.', alt: 'A hand tilts a flat translucent beaker and the lights inside flow to one corner' }, { img: 'rain-on', at: 'c4 fill half', cap: 'In the dark, almost full.', alt: 'The beaker glows blue-white in a dark room, with only the top rows of lights off' }, { img: 'rain-off', at: 'c4 fill half', cap: 'With the lights off. The spout is in the corner.', alt: 'A hand holds the flat white beaker, its grid of lights showing faintly through the case' }],
  },
  mask: {
    title: 'Mask in a Frame', year: '2025', type: 'Interactive installation', kinds: ['installation'], cut: 'play-mask', course: 'Physical Computing, NYU ITP',
    text: 'Stand close for a few seconds and a mask pushes out through the cut paper, lit from behind.',
    facts: [['With', 'Lingwu Li'], ['Made with', 'Arduino, distance sensor, linear actuator']],
    links: [blog('Midterm-Project-Week-6-2840213a130b801ebd6fd7080769f21d')],
    figs: [{ video: 'play-mask', img: 'play-mask', alt: 'A white mask pushes out of a black paper panel with red paper details' }],
  },
  sword: {
    title: 'Infrared Sword', year: '2026', type: 'Game controller', kinds: ['object'], cut: 'play-sword', course: 'New Arcade, NYU ITP',
    text: 'A model sword, cut short and fitted with infrared lights so a webcam can follow it. It became the controller for a fruit-slicing game.',
    facts: [['Made with', 'Unity, OpenCV, 3D-printed mounts']],
    links: [blog('New-Arcade-Midterm-Collection-3420213a130b800f892ec85fa2e3b028')],
    figs: [{ img: 'play-sword', cap: 'The infrared lights sit on the guard.', alt: 'A hand holds a short black sword with wires and infrared lights on the guard' }, { img: 'play-sword-2', cap: 'The game being set up in Unity.', alt: 'Unity scene with a wooden board and an apple' }],
  },
  arm: {
    title: 'Robot Arm', year: '2026', type: 'Robot arm', kinds: ['object'], cut: 'play-arm-2', course: 'OK Robot, NYU ITP',
    text: 'A human-shaped arm that starts to move when its camera sees a face. I modelled the shell, built it and wrote the code.',
    facts: [['With', 'Shentong (idea)'], ['Made with', 'Two ESP32 boards, LeRobot joints, hand model from the web']],
    links: [blog('Week-6-7-Final-Assignment-3200213a130b80a2a439e169323f5680')],
    figs: [{ img: 'play-arm-2', cap: 'Shell and joints in CAD.', alt: 'CAD render of a forearm, upper arm and hand' }, { img: 'play-arm', cap: 'The built arm.', alt: 'A 3D-printed arm with a realistic hand and visible motors lies on a table' }],
  },
  crank: {
    title: 'Paper Crank', year: '2026', type: 'Paper mechanism', kinds: ['object'], cut: 'play-crank', course: 'Automatons, NYU ITP',
    text: 'A cardboard crank and slider that pulls folded paper open and pushes it shut again. A first test for an automaton.',
    facts: [['Made with', 'Cardboard and paper']],
    links: [blog('Assignment-2-Cardboard-Mechanism-Prototype-c9e0213a130b8272a2a401967852e69a')],
    figs: [{ video: 'play-crank', img: 'play-crank', alt: 'Hands turn a cardboard crank and a strip of folded paper opens and closes' }],
  },
  switch: {
    title: 'Pull Switch', year: '2026', type: 'Wearable light switch', kinds: ['object'], cut: 'play-switch', course: 'Connected Devices, NYU ITP',
    text: 'A wristband that turns a lamp on or off when you pull at the air, as if a cord were hanging there.',
    facts: [['Made with', 'Arduino with a motion sensor, smart lamp']],
    figs: [{ img: 'play-switch', alt: 'An Arduino board in a white 3D-printed case on a grey woven wristband' }, { img: 'play-switch-2', cap: 'The full idea also lets you pick the lamp by looking at it. That part is only a sketch.', alt: 'Sketch of a person looking at a lamp and pulling with one hand' }],
  },
  bin: {
    title: 'Battery Bin', year: '2026', type: 'Talking bin', kinds: ['object'], cut: 'cover-bin', course: 'OK Robot, NYU ITP',
    text: 'A bin that looks at what you throw in and answers out loud. It tells batteries from other waste, because batteries should not go in the general bin.',
    facts: [['With', 'Shentong'], ['Made with', 'Arduino, webcam, Teachable Machine, p5.js, 3D print'], ['Status', 'Recognition works. The part that throws waste back out was dropped.']],
    links: [blog('Week-4-5-3070213a130b8074bba3d72d3beb15a8')],
    figs: [{ video: 'arc-bin', img: 'arc-bin', cap: 'Test with paper and a battery. The video has no sound.', alt: 'Paper and then a battery lie in the upper tray of a white bin' }, { img: 'arc-bin-2', cap: 'Section in CAD, with the planned mechanism below the tray.', alt: 'Coloured CAD section of the bin' }],
  },
  kitchen: {
    title: 'Kitchen Safety Monitor', year: '2026', type: 'Sensor and dashboard', kinds: ['object', 'code'], cut: 'arc-kitchen', course: 'Connected Devices, NYU ITP',
    text: 'A sensor by the stove that watches heat and humidity, and a web page that turns red when the kitchen gets too hot and dry.',
    facts: [['With', 'Shentong, who set up the data connection, the server and the first dashboard'], ['My part', 'I rebuilt the server and the chart on my own to learn how they work, with help from AI']],
    figs: [{ img: 'arc-kitchen', cap: 'The device on the stove.', alt: 'A small white box with a sensor and a red light on a stove' }, { img: 'arc-kitchen-2', cap: 'The chart in my version, running on simulated data.', alt: 'Line chart of temperature and humidity' }],
  },
  aidraw: {
    title: 'AI Drawing Studio', year: '2026', type: 'Drawing tool', kinds: ['code'], cut: 'cover-aidraw', course: 'Code Your Way, NYU ITP',
    text: 'A drawing page that records every stroke, plays the drawing back, and lets a small AI model continue it. The idea grew into <a href="#co-stroke">co-Stroke</a>.',
    facts: [['Made with', 'p5.js, SketchRNN, with help from AI']], links: [['Code on GitHub', 'https://github.com/StonesGate604/AIdrawing']],
    figs: [{ video: 'arc-aidraw', img: 'arc-aidraw', cap: 'One recorded drawing, played back step by step.', alt: 'A line drawing of a flower appears stroke by stroke' }, { run: 'https://stonesgate604.github.io/AIdrawing/sketch_rnn_player.html', ask: 'start', least: 1000, img: 'arc-aidraw-2', cap: 'Try it: choose a subject and let the model draw, or draw a few lines first.', alt: 'Dark drawing software with an empty canvas, colours and a timeline' }],
  },
  spikes: {
    title: 'Spiky Ball', year: '2026', type: 'Shader', kinds: ['code'], cut: 'still-spikes', course: SHADER,
    text: 'A ball that grows long spikes when it is far from the ring, and turns smooth and white as it passes through. The vertex shader moves every point by its distance to the ring.',
    facts: [['Made with', 'three.js, GLSL'], ['Based on', `the course example ${template('2dqvd', 'blob portal')} from Elias Zananiri’s class. I replaced its soft, coloured blob with the spikes and the change from dark to white.`]], links: [box('xkt4s7')],
    figs: [{ run: 'spikes', img: 'play-spikes', cap: 'Running live. The ball moves through the ring by itself.', alt: 'A white ball leaves a ring, turns dark and grows long spikes, then comes back smooth' }],
  },
  ripple: {
    title: 'Pixel Ripple', year: '2026', type: 'Shader', kinds: ['code'], cut: 'still-ripple', course: SHADER,
    text: 'A blue surface that never lies quite still. Click it and a ripple spreads from that point. A second shader then turns the whole picture into large pixels.',
    facts: [['Made with', 'three.js, GLSL'], ['Based on', 'the course example “st-index-extent” from Elias Zananiri’s class. I added the ripple and the pixels.']], links: [box('3z2wfw')],
    figs: [{ run: 'ripple', img: 'play-ripple', cap: 'Running live. Click the blue surface to send out a ripple.', alt: 'Bright rings appear and fade on a blue pixelated square' }],
  },
  galaxy: {
    title: 'Particle Galaxy', year: '2026', type: 'Shader', kinds: ['code'], cut: 'play-galaxy', course: SHADER,
    text: '16,384 particles circle one centre. Gravity pulls each of them at every step, all calculated on the graphics card, and a slider makes the pull stronger or weaker.',
    facts: [['Made with', 'three.js, GLSL'], ['Based on', `the course example ${template('87njd', 'particles instanced')} from Elias Zananiri’s class. I turned its box of coloured particles into a spinning disc with gravity.`]], links: [box('86hph6')],
    figs: [{ run: 'galaxy', img: 'play-galaxy', cap: 'Running live. Drag the slider to change the gravity.', alt: 'A disc of small white particles spins around a bright centre and slowly spreads' }],
  },
  planets: {
    title: 'Small Solar System', year: '2026', type: 'three.js scene', kinds: ['code'], cut: 'play-planets', course: SHADER,
    text: 'A sun, two planets and a moon. Each one is attached to the one it circles, so a single turn of the sun moves everything around it. The sun is also the only strong light.',
    facts: [['Made with', 'three.js']],
    figs: [{ video: 'play-planets', img: 'play-planets', cap: 'Recorded from the code.', alt: 'Two green planets and a small moon circle a yellow sun on black' }],
  },
  grass: {
    title: 'Grass in the Wind', year: '2026', type: 'p5.js sketch', kinds: ['code'], cut: 'play-grass', course: SHADER,
    text: 'A field of 2,500 blades of grass. Noise moves them like wind, and the mouse pushes them aside and turns their tips purple.',
    facts: [['Made with', 'p5.js; the noise part with help from Gemini']],
    figs: [{ run: 'grass', img: 'play-grass', cap: 'Running live. Move the mouse or a finger through the grass.', alt: 'Green grass sways while a purple dent moves through it' }],
  },
  starwave: {
    title: 'Star Waves', year: '2026', type: 'Shader', kinds: ['code'], cut: 'play-starwave', course: SHADER,
    text: 'Waves run outwards from the centre, but the angle bends them, so the circles become six-pointed stars. The whole picture is one fragment shader.',
    facts: [['Made with', 'p5.js, GLSL']],
    figs: [{ run: 'starwave', img: 'play-starwave', cap: 'Running live.', alt: 'Orange and turquoise star-shaped stripes move outwards' }],
  },
  portrait: {
    title: 'Self-Portrait in Dots', year: '2025', type: 'p5.js sketch', kinds: ['code'], cut: 'play-portrait', course: ICM,
    text: 'The first assignment was a self-portrait. I wanted to look blurry and easy to miss, so the sketch reads colours from a photo and draws each one as a circle of random size.',
    facts: [['Made with', 'p5.js']], links: [ICM_BLOG, ['Open the sketch', p5('42iMRKLxW')]],
    figs: [{ run: 'portrait', img: 'play-portrait', cap: 'Running live. The dots keep changing their size.', alt: 'A portrait made of overlapping coloured circles on black' }],
  },
  cone: {
    title: 'Follow the Mouse', year: '2025', type: 'p5.js sketch', kinds: ['code'], cut: 'cover-cone', course: ICM,
    text: 'A soft cone that always leans towards the mouse. It stretches when the mouse moves away, and its colour changes every time the sketch starts.',
    facts: [['Made with', 'p5.js'], ['Based on', '<a href="https://openprocessing.org/sketch/1214064">210608 by Sayama</a>, CC BY-NC-SA 4.0. I kept the function that draws one cone and changed how it moves.']], links: [ICM_BLOG, ['Open the sketch', p5('AfkEyryhQ')]],
    figs: [{ run: 'cone', img: 'play-cone', cap: 'Running live. The cone follows the mouse or a finger. A restart gives it another colour.', alt: 'A grey cone with an orange tip turns and stretches on white' }],
  },
  roads: {
    title: 'Two Roads', year: '2025', type: 'p5.js sketch', kinds: ['code'], cut: 'cover-roads', course: ICM,
    text: 'Two roads grow from the middle of the screen, a little different each time. Click the end of one to choose it. I made this opening scene and the roads.',
    facts: [['With', 'Jerome (the animations behind the roads)'], ['Made with', 'p5.js'], ['Reference', '<a href="https://openprocessing.org/sketch/2354159">A branching sketch on OpenProcessing</a>']], links: [ICM_BLOG, ['Open the sketch', 'https://editor.p5js.org/yh6371/sketches/f5O_5sXLP']],
    figs: [{ run: 'roads', img: 'play-roads', cap: 'Running live. When both roads have grown, click the end of one.', alt: 'A grey tiled road and a road of coloured dots grow in opposite directions' }],
  },
  flow: {
    title: 'Flow Lines', year: '2025', type: 'p5.js sketch', kinds: ['code'], cut: 'play-flow', course: ICM,
    text: 'Hundreds of dots leave the left edge and follow the same invisible current. Each keeps its own colour, so together they draw the waves.',
    facts: [['Made with', 'p5.js, a vector field from sine waves and noise']], links: [ICM_BLOG, ['Open the sketch', p5('ECVE0Y5fQ')]],
    figs: [{ run: 'flow', img: 'play-flow', cap: 'Running live. Click to draw a new current.', alt: 'Rainbow-coloured dots form waves on black' }],
  },
  garden: {
    title: 'Life Garden', year: '2025', type: 'p5.js sketch', kinds: ['code'], cut: 'cover-garden', course: `${ICM}, midterm`,
    text: 'Conway’s Game of Life, where cells that survive grow up and bloom into one of three flowers. A cell that dies leaves a small cross. Click to plant a ring and see what it does to its neighbours.',
    facts: [['Made with', 'p5.js. The basic game follows a video tutorial, written with help from AI.']], links: [ICM_BLOG, ['Open the sketch', p5('kgjoSqi_u')]],
    figs: [{ run: 'garden', img: 'play-garden', cap: 'Running live. Click anywhere to plant a ring of cells.', alt: 'Green cells spread over white and turn into small red, blue and orange flowers' }],
  },
  rhythm: {
    title: 'Four-Key Rhythm', year: '2025', type: 'Browser game', kinds: ['code'], cut: 'play-rhythm-2', course: ICM,
    text: 'A rhythm game for four keys. The second version listens to a song, finds its beats and turns them into falling notes, and a hit bursts into sparks.',
    facts: [['Made with', 'p5.js and p5.sound, first version with help from ChatGPT']], links: [ICM_BLOG, ['Play the second version', p5('jDtkEMNqM')], ['First version', p5('Z9gIyIwkA')]],
    figs: [{ run: 'rhythm', ask: 'sound', img: 'play-rhythm-2', cap: 'First version, ready to play. Press D, F, J or K when a dot meets the yellow line, or tap its lane.', alt: 'Blue and green circles fall in four lanes towards a yellow line' }, { run: 'https://editor.p5js.org/StonesGate604/embed/jDtkEMNqM', ask: 'sound', least: 650, shape: [650, 870], img: 'play-rhythm', cap: 'Second version, with notes from a song and sparks after a hit. It loads from the p5.js editor; click the picture once to start the song.', alt: 'Green circles fall in the second of four lanes above yellow sparks' }],
  },
  life: {
    title: 'Game of Music Life', year: '2025', type: 'Music sketch', kinds: ['code'], cut: 'play-life', course: `${ICM}, final weeks`,
    text: 'Conway’s Game of Life turned into a score. The grid freezes block by block, each block becomes a note, and the finished pattern plays as a loop.',
    facts: [['Made with', 'p5.js, final version written with help from Gemini']], links: [ICM_BLOG, ['Play it with sound', p5('xYElfG36N')], ['First version', p5('z6kcivP7c')]],
    figs: [{ run: 'life', ask: 'sound', img: 'play-life', cap: 'Final version. When all sixteen blocks are notes, they play as a loop. Click to begin again.', alt: 'Green cells move on a black grid and turn white, block by block, with note names' }, { run: 'life-1', ask: 'sound', img: 'play-life-1', shape: [1, 1], cap: 'First version, also running: a bar scans the grid, and the height of a cell decides melody, chord or bass.', alt: 'Blue and green cells on a black grid with a grey scanning bar' }],
  },
  vase: {
    title: 'Melting Vase Maker', year: '2023', type: 'Low-tech machine', kinds: ['object'], cut: 'cover-vase', course: 'Low Tech Factory, XJTLU',
    text: 'A hand-built machine that makes vases. A block of foam turns and rises while grinders cut into it, and the small errors leave a flowing pattern. No two come out the same.',
    facts: [['Credit', 'Group work'], ['Made with', 'Wood, electric turntable, grinders, dense foam'], ['Inspired by', '“Cutting Edge” by Martijn Rigters']],
    figs: [{ img: 'arc-vase', cap: 'Vases made by the machine.', alt: 'White vases with orange, pink and green grooves holding flowers' }, { img: 'arc-vase-3', cap: 'The machine.', alt: 'A wooden frame with a turntable, two grinders and a crank' }, { img: 'arc-vase-2', cap: 'More results.', alt: 'A group of carved foam vases on black' }],
  },
  bag: {
    title: 'Deconstruction and Reorganisation', year: '2023', type: 'Textile system', kinds: ['object'], cut: 'cover-bag', course: 'Industrial Design, XJTLU',
    text: 'Cutting clothes leaves scraps that factories throw away. Here they become small pieces that lock together, as a bag or as a pattern on a jacket.',
    facts: [['Status', 'Material tests and renders']],
    figs: [{ img: 'arc-bag', cap: 'The pieces on a garment.', alt: 'Render of a figure in a hoodie covered with interlocking pieces' }, { img: 'arc-bag-2', cap: 'Tests with fabric and paper, and a bag.', alt: 'Six photos of interlocking pieces in different shapes and colours' }, { img: 'arc-bag-3', cap: 'Sketches.', alt: 'Sketches of garments, bags and grids' }],
  },
  device: {
    title: 'Desktop Device', year: '', when: 'Before 2025', type: 'Product study', kinds: ['object'], cut: 'arc-render', course: '',
    text: 'A red box with a tilted dark front and a handle.',
    facts: [],
    figs: [{ img: 'arc-render', alt: 'Render of a red box with a dark slanted front' }],
  },
  bike: {
    title: 'Cargo Bike', year: '', when: 'Before 2025', type: 'Product study', kinds: ['object'], cut: 'arc-render-2', course: '',
    text: 'A cargo bike whose load is split into boxes that lift out one by one.',
    facts: [],
    figs: [{ img: 'arc-render-2', alt: 'Yellow cargo bike with blue boxes' }],
  },
  dragonfly: {
    title: 'Dragonfly Aircraft', year: '', when: 'Before 2025', type: 'Product study', kinds: ['object'], cut: 'arc-render-4', course: '',
    text: 'An aircraft with the body and the four wings of a dragonfly.',
    facts: [],
    figs: [{ img: 'arc-render-4', cap: 'Model.', alt: 'Grey model of an aircraft with four long wings' }, { img: 'arc-render-3', cap: 'Sketches.', alt: 'Sketches of an orange aircraft with dragonfly wings' }],
  },
};

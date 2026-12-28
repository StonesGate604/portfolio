/* The Archive: every work in one list. The formal projects come from js/projects.js and link to their own pages;
   the other works are below and have a page each at #archive/<id>.
   cut    cover: the original picture with its background (Kevin, 2026-12-28); only CAD drawings, logos and plain line work stay without one
   type   what it is, in a few words; kinds decide the filter: object | code | installation | poster | illustration
          One entry is one work. A kind of work, such as posters, is a filter, never an entry.
   figs   the real photos, videos and screenshots, in order
          { img } or { video, img }, with cap and alt ; small:true puts figures side by side
   facts  extra lines for the left column; links [[label, url]]
   To remove a work, delete its entry here and its media in assets. */
export const ARCHIVE_INTRO = 'Everything in one list: projects, course work, experiments and drawings.';

export const KINDS = [['', 'All'], ['object', 'Objects'], ['code', 'Code and screen'], ['installation', 'Installations'], ['poster', 'Posters'], ['illustration', 'Illustrations']];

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
  'game-controller-panel': { type: 'Car control panel', kinds: ['object'] },
  containight: { type: 'Lamp', kinds: ['object'] },
  'candle-holder': { type: 'Candle holder', kinds: ['object'] },
  'sustainable-memory': { type: 'Interactive installation', kinds: ['installation'] },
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
    facts: [['With', 'Simon Deng, Jerry Zhao'], ['Status', 'Playtested with a prototype; final tiles in CAD']],
    figs: [{ img: 'arc-trap', cap: 'Playtest.', alt: 'Hands move pawns on a colourful board surrounded by cards and tokens' }, { img: 'arc-trap-4', cap: 'The first paper version.', alt: 'A small paper board with dice and handwritten notes' }, { img: 'arc-trap-2', cap: 'The final board, 14 by 14 spaces. Each kind of space has its own colour and symbol.', alt: 'Board layout with grey mountains, blue rivers and coloured special spaces' }, { img: 'arc-trap-3', cap: 'Tiles and board base in CAD.', alt: 'CAD drawings of engraved tiles and a modular board base' }],
  },
  rain: {
    title: 'A Cup of Rain', year: '2026', type: 'Light object', kinds: ['object'], cut: 'play-rain', course: 'Connected Devices, NYU ITP',
    text: 'A beaker of light that shows how much rain is forecast for New York. More rain means more lights. Tilt it and the light runs like water.',
    facts: [['Made with', 'Arduino, LED matrix, 3D print']],
    figs: [{ video: 'play-rain', img: 'play-rain', cap: 'Tilt test with an earlier version of the code.', alt: 'A hand tilts a flat translucent beaker and the lights inside flow to one corner' }],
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
    figs: [{ video: 'arc-aidraw', img: 'arc-aidraw', cap: 'One recorded drawing, played back step by step.', alt: 'A line drawing of a flower appears stroke by stroke' }, { img: 'arc-aidraw-2', cap: 'The interface.', alt: 'Dark drawing software with an empty canvas, colours and a timeline' }],
  },
  spikes: {
    title: 'Spiky Ball', year: '2026', type: 'Shader', kinds: ['code'], cut: 'still-spikes', course: SHADER,
    text: 'A ball that grows long spikes when it is far from the ring, and turns smooth and white as it passes through. The vertex shader moves every point by its distance to the ring.',
    facts: [['Made with', 'three.js, GLSL'], ['Based on', `the course example ${template('2dqvd', 'blob portal')} from Elias Zananiri’s class. I replaced its soft, coloured blob with the spikes and the change from dark to white.`]], links: [box('xkt4s7')],
    figs: [{ video: 'play-spikes', img: 'play-spikes', cap: 'Recorded from the code.', alt: 'A white ball leaves a ring, turns dark and grows long spikes, then comes back smooth' }],
  },
  ripple: {
    title: 'Pixel Ripple', year: '2026', type: 'Shader', kinds: ['code'], cut: 'still-ripple', course: SHADER,
    text: 'A blue surface that never lies quite still. Click it and a ripple spreads from that point. A second shader then turns the whole picture into large pixels.',
    facts: [['Made with', 'three.js, GLSL'], ['Based on', 'the course example “st-index-extent” from Elias Zananiri’s class. I added the ripple and the pixels.']], links: [box('3z2wfw')],
    figs: [{ video: 'play-ripple', img: 'play-ripple', cap: 'Recorded from the code, with three clicks added for the video.', alt: 'Bright rings appear and fade on a blue pixelated square' }],
  },
  galaxy: {
    title: 'Particle Galaxy', year: '2026', type: 'Shader', kinds: ['code'], cut: 'play-galaxy', course: SHADER,
    text: '16,384 particles circle one centre. Gravity pulls each of them at every step, all calculated on the graphics card, and a slider makes the pull stronger or weaker.',
    facts: [['Made with', 'three.js, GLSL'], ['Based on', `the course example ${template('87njd', 'particles instanced')} from Elias Zananiri’s class. I turned its box of coloured particles into a spinning disc with gravity.`]], links: [box('86hph6')],
    figs: [{ video: 'play-galaxy', img: 'play-galaxy', cap: 'Recorded from the same formulas, seen from slightly above.', alt: 'A disc of small white particles spins around a bright centre and slowly spreads' }],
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
    facts: [['Made with', 'p5.js; the noise part with help from Gemini']], links: [['Open the sketch', p5('AEqr1vY20')]],
    figs: [{ video: 'play-grass', img: 'play-grass', cap: 'Recorded from the code, with a mouse path added for the video.', alt: 'Green grass sways while a purple dent moves through it' }],
  },
  starwave: {
    title: 'Star Waves', year: '2026', type: 'Shader', kinds: ['code'], cut: 'play-starwave', course: SHADER,
    text: 'Waves run outwards from the centre, but the angle bends them, so the circles become six-pointed stars. The whole picture is one fragment shader.',
    facts: [['Made with', 'p5.js, GLSL']], links: [['Open the sketch', p5('KBWkvOibz')]],
    figs: [{ video: 'play-starwave', img: 'play-starwave', cap: 'Recorded from the code.', alt: 'Orange and turquoise star-shaped stripes move outwards' }],
  },
  portrait: {
    title: 'Self-Portrait in Dots', year: '2025', type: 'p5.js sketch', kinds: ['code'], cut: 'play-portrait', course: ICM,
    text: 'The first assignment was a self-portrait. I wanted to look blurry and easy to miss, so the sketch reads colours from a photo and draws each one as a circle of random size.',
    facts: [['Made with', 'p5.js']], links: [ICM_BLOG, ['Open the sketch', p5('42iMRKLxW')]],
    figs: [{ img: 'play-portrait', alt: 'A portrait made of overlapping coloured circles on black' }],
  },
  cone: {
    title: 'Follow the Mouse', year: '2025', type: 'p5.js sketch', kinds: ['code'], cut: 'cover-cone', course: ICM,
    text: 'A soft cone that always leans towards the mouse. It stretches when the mouse moves away, and its colour changes every time the sketch starts.',
    facts: [['Made with', 'p5.js'], ['Based on', '<a href="https://openprocessing.org/sketch/1214064">210608 by Sayama</a>, CC BY-NC-SA 4.0. I kept the function that draws one cone and changed how it moves.']], links: [ICM_BLOG, ['Open the sketch', p5('AfkEyryhQ')]],
    figs: [{ video: 'play-cone', img: 'play-cone', cap: 'Recorded from the code, with a mouse path added for the video.', alt: 'A grey cone with an orange tip turns and stretches on white' }],
  },
  roads: {
    title: 'Two Roads', year: '2025', type: 'p5.js sketch', kinds: ['code'], cut: 'cover-roads', course: ICM,
    text: 'Two roads grow from the middle of the screen, a little different each time. Click the end of one to choose it. I made this opening scene and the roads.',
    facts: [['With', 'Jerome (the animations behind the roads)'], ['Made with', 'p5.js'], ['Reference', '<a href="https://openprocessing.org/sketch/2354159">A branching sketch on OpenProcessing</a>']], links: [ICM_BLOG, ['Open the sketch', 'https://editor.p5js.org/yh6371/sketches/f5O_5sXLP']],
    figs: [{ img: 'play-roads', alt: 'A grey tiled road and a road of coloured dots grow in opposite directions' }],
  },
  flow: {
    title: 'Flow Lines', year: '2025', type: 'p5.js sketch', kinds: ['code'], cut: 'play-flow', course: ICM,
    text: 'Hundreds of dots leave the left edge and follow the same invisible current. Each keeps its own colour, so together they draw the waves.',
    facts: [['Made with', 'p5.js, a vector field from sine waves and noise']], links: [ICM_BLOG, ['Open the sketch', p5('ECVE0Y5fQ')]],
    figs: [{ img: 'play-flow', alt: 'Rainbow-coloured dots form waves on black' }],
  },
  garden: {
    title: 'Life Garden', year: '2025', type: 'p5.js sketch', kinds: ['code'], cut: 'cover-garden', course: `${ICM}, midterm`,
    text: 'Conway’s Game of Life, where cells that survive grow up and bloom into one of three flowers. A cell that dies leaves a small cross. Click to plant a ring and see what it does to its neighbours.',
    facts: [['Made with', 'p5.js. The basic game follows a video tutorial, written with help from AI.']], links: [ICM_BLOG, ['Open the sketch', p5('kgjoSqi_u')]],
    figs: [{ video: 'play-garden', img: 'play-garden', cap: 'Recorded from the code. Two rings are planted along the way.', alt: 'Green cells spread over white and turn into small red, blue and orange flowers' }],
  },
  rhythm: {
    title: 'Four-Key Rhythm', year: '2025', type: 'Browser game', kinds: ['code'], cut: 'play-rhythm-2', course: ICM,
    text: 'A rhythm game for four keys. The second version listens to a song, finds its beats and turns them into falling notes, and a hit bursts into sparks.',
    facts: [['Made with', 'p5.js and p5.sound, first version with help from ChatGPT']], links: [ICM_BLOG, ['Play the second version', p5('jDtkEMNqM')], ['First version', p5('Z9gIyIwkA')]],
    figs: [{ img: 'play-rhythm-2', cap: 'First version.', alt: 'Blue and green circles fall in four lanes towards a yellow line' }, { img: 'play-rhythm', cap: 'Second version, with sparks after a hit.', alt: 'Green circles fall in the second of four lanes above yellow sparks' }],
  },
  life: {
    title: 'Game of Music Life', year: '2025', type: 'Music sketch', kinds: ['code'], cut: 'play-life', course: `${ICM}, final weeks`,
    text: 'Conway’s Game of Life turned into a score. The grid freezes block by block, each block becomes a note, and the finished pattern plays as a loop.',
    facts: [['Made with', 'p5.js, final version written with help from Gemini']], links: [ICM_BLOG, ['Play it with sound', p5('xYElfG36N')], ['First version', p5('z6kcivP7c')]],
    figs: [{ video: 'play-life', img: 'play-life', cap: 'Final version. The video has no sound.', alt: 'Green cells move on a black grid and turn white, block by block, with note names' }, { img: 'play-life-1', cap: 'First version: a bar scans the grid, and the height of a cell decides melody, chord or bass.', alt: 'Blue and green cells on a black grid with a grey scanning bar' }],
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
  spectrums: {
    title: 'Spectrums & Lenses', year: '2024', type: 'Poster', kinds: ['poster'], cut: 'arc-poster-5', course: 'Industrial Design, XJTLU',
    text: 'Poster for the graduation show of my industrial design class. Four fields of work are drawn as lit signs.',
    facts: [],
    figs: [{ img: 'arc-poster-5', alt: 'Dark poster with glowing icons and the title Spectrums and Lenses' }],
  },
  festival: {
    title: 'Autumn Festival', year: '2021', type: 'Poster', kinds: ['poster'], cut: 'arc-poster-7', course: 'ACG Club, XJTLU',
    text: 'Poster for the autumn festival of the student ACG club: a flea market, a maid café, games and music.',
    facts: [],
    figs: [{ img: 'arc-poster-7', alt: 'Loud poster with a red-haired character' }],
  },
  ultraboost: {
    title: 'Ultraboost', year: '', when: 'Between 2020 and 2024', type: 'Poster', kinds: ['poster'], cut: 'arc-poster-1', course: 'Industrial Design, XJTLU',
    text: 'Two posters about one running shoe. The first shows how it is made, with small workers building a giant one. The second shows what it feels like.',
    facts: [],
    figs: [{ img: 'arc-poster-1', cap: 'How it is made.', alt: 'Drawing of small workers building a giant shoe' }, { img: 'arc-poster-6', cap: 'How it feels.', alt: 'Line drawing of a shoe with a blue arrow' }],
  },
  hat: {
    title: 'Free to Charge', year: '', when: 'Between 2020 and 2024', type: 'Poster', kinds: ['poster'], cut: 'arc-poster-3', course: 'Industrial Design, XJTLU',
    text: 'Poster for a hat with a folding solar panel that charges phones.',
    facts: [],
    figs: [{ img: 'arc-poster-3', alt: 'Green poster with a folded solar hat' }],
  },
  separator: {
    title: 'Cyclonic Separator', year: '', when: 'Between 2020 and 2024', type: 'Poster', kinds: ['poster'], cut: 'arc-poster-4', course: 'Industrial Design, XJTLU',
    text: 'Poster that explains an add-on for vacuum cleaners: how the air turns, where the dust falls, and how the parts fit.',
    facts: [],
    figs: [{ img: 'arc-poster-4', alt: 'Technical poster with tubes and arrows' }],
  },
  fascycle: {
    title: 'FAS²-YCLE', year: '', when: 'Between 2020 and 2024', type: 'Poster', kinds: ['poster'], cut: 'arc-poster-2', course: 'Industrial Design, XJTLU',
    text: 'Infographic about the life of fashion waste, today and in a proposed system where scraps become packaging and accessories.',
    facts: [['With', 'Yiyun Liang, Zhe Zhang, Hongfei Xu']],
    figs: [{ img: 'arc-poster-2', alt: 'Dark isometric infographic of a fabric factory' }],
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
  mask02: {
    title: 'Stones Gate 02', year: '', when: 'Before 2025', type: 'Illustration', kinds: ['illustration'], cut: 'arc-draw-1', course: '',
    text: 'A masked figure in a suit. Stones Gate, 石门, is the name I sign with.',
    facts: [],
    figs: [{ img: 'arc-draw-1', alt: 'A figure with a black mask and golden horns' }],
  },
  samurai: {
    title: 'Samurai', year: '', when: 'Before 2025', type: 'Illustration', kinds: ['illustration'], cut: 'arc-draw-2', course: '',
    text: 'A samurai in modern field gear.',
    facts: [],
    figs: [{ img: 'arc-draw-2', alt: 'A samurai in modern gear on yellow' }],
  },
  storm: {
    title: 'Storm', year: '', when: 'Before 2025', type: 'Illustration', kinds: ['illustration'], cut: 'arc-draw-3', course: '',
    text: 'A figure in embroidered clothes in a storm of red and green.',
    facts: [],
    figs: [{ img: 'arc-draw-3', alt: 'A figure with blue hair in a red and green storm' }],
  },
  scarf: {
    title: 'Orange Scarf', year: '', when: 'Before 2025', type: 'Illustration', kinds: ['illustration'], cut: 'arc-draw-4', course: '',
    text: 'A young knight with a scarf in the wind.',
    facts: [],
    figs: [{ img: 'arc-draw-4', alt: 'A knight with an orange scarf' }],
  },
  ronin: {
    title: 'Ronin', year: '', when: 'Before 2025', type: 'Illustration', kinds: ['illustration'], cut: 'arc-draw-5', course: '',
    text: 'A fighter in a loose red and blue coat.',
    facts: [],
    figs: [{ img: 'arc-draw-5', alt: 'A fighter in a red and blue coat' }],
  },
  cosmonaut: {
    title: 'Cosmonaut', year: '', when: 'Before 2025', type: 'Illustration', kinds: ['illustration'], cut: 'arc-draw-6', course: '',
    text: 'A barefoot cosmonaut in a red space suit.',
    facts: [],
    figs: [{ img: 'arc-draw-6', alt: 'A figure in a red space suit in front of a poster of the moon' }],
  },
  bubblegum: {
    title: 'Bubble Gum', year: '', when: 'Before 2025', type: 'Illustration', kinds: ['illustration'], cut: 'arc-draw-7', course: '',
    text: 'Two friends, one of them blowing a bubble.',
    facts: [],
    figs: [{ img: 'arc-draw-7', alt: 'Two friends, one blowing bubble gum' }],
  },
  knight: {
    title: 'Knight', year: '', when: 'Before 2025', type: 'Illustration', kinds: ['illustration'], cut: 'arc-draw-8', course: '',
    text: 'A knight in white and blue.',
    facts: [],
    figs: [{ img: 'arc-draw-8', alt: 'A blond knight with a sword' }],
  },
};

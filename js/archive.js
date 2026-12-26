/* The Archive: every work in one list. The formal projects come from js/projects.js and link to their own pages;
   the other works are below and have a page each at #archive/<id>.
   cut    cover: one object cut out on the plain page, like the project covers
   type   what it is, in a few words; kinds decide the filter: object | code | installation | graphic
   figs   the real photos, videos and screenshots, in order; the first one also fades in when a cover is hovered
          { img } or { video, img }, with cap and alt ; small:true puts figures side by side
   facts  extra lines for the left column; links [[label, url]]
   To remove a work, delete its entry here and its media in assets. */
export const ARCHIVE_INTRO = 'Everything in one list: projects, course work, experiments and drawings.';

/* The works on the home page */
export const ARCHIVE_HOME = ['trap', 'mask', 'flow', 'vase', 'arm', 'garden', 'bag', 'rain'];

export const KINDS = [['', 'All'], ['object', 'Objects'], ['code', 'Code and screen'], ['installation', 'Installations'], ['graphic', 'Graphics']];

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
const p5 = id => `https://editor.p5js.org/StonesGate604/sketches/${id}`;

/* In list order, newest first within a year. Works without a certain year have year: '' and a when: line. */
export const WORKS = {
  trap: {
    title: 'Tap & Trap', year: '2026', type: 'Board game', kinds: ['object', 'graphic'], cut: 'cover-trap', course: 'GDPC, NYU ITP',
    text: 'A board game for two teams of two. You can see where a trap lies, but not what it does, so every turn asks whether the short way is worth the risk.',
    facts: [['With', 'Simon Deng, Jerry Zhao'], ['Status', 'Playtested with a prototype; final tiles in CAD']],
    figs: [{ img: 'arc-trap', cap: 'Playtest.', alt: 'Hands move pawns on a colourful board surrounded by cards and tokens' }, { img: 'arc-trap-4', cap: 'The first paper version.', alt: 'A small paper board with dice and handwritten notes' }, { img: 'arc-trap-2', cap: 'The final board, 14 by 14 spaces. Each kind of space has its own colour and symbol.', alt: 'Board layout with grey mountains, blue rivers and coloured special spaces' }, { img: 'arc-trap-3', cap: 'Tiles and board base in CAD.', alt: 'CAD drawings of engraved tiles and a modular board base' }],
  },
  rain: {
    title: 'A Cup of Rain', year: '2026', type: 'Light object', kinds: ['object'], cut: 'cover-rain', course: 'Connected Devices, NYU ITP',
    text: 'A beaker of light that shows how much rain is forecast for New York. More rain means more lights. Tilt it and the light runs like water.',
    facts: [['Made with', 'Arduino, LED matrix, 3D print']],
    figs: [{ video: 'play-rain', img: 'play-rain', cap: 'Tilt test with an earlier version of the code.', alt: 'A hand tilts a flat translucent beaker and the lights inside flow to one corner' }],
  },
  mask: {
    title: 'Mask in a Frame', year: '2025', type: 'Interactive installation', kinds: ['installation'], cut: 'cover-mask', course: 'Physical Computing, NYU ITP',
    text: 'Stand close for a few seconds and a mask pushes out through the cut paper, lit from behind.',
    facts: [['With', 'Lingwu Li'], ['Made with', 'Arduino, distance sensor, linear actuator']],
    figs: [{ video: 'play-mask', img: 'play-mask', alt: 'A white mask pushes out of a black paper panel with red paper details' }],
  },
  sword: {
    title: 'Infrared Sword', year: '2026', type: 'Game controller', kinds: ['object'], cut: 'cover-sword', course: 'New Arcade, NYU ITP',
    text: 'A model sword, cut short and fitted with infrared lights so a webcam can follow it. It became the controller for a fruit-slicing game.',
    facts: [['Made with', 'Unity, OpenCV, 3D-printed mounts']],
    figs: [{ img: 'play-sword', cap: 'The infrared lights sit on the guard.', alt: 'A hand holds a short black sword with wires and infrared lights on the guard' }, { img: 'play-sword-2', cap: 'The game being set up in Unity.', alt: 'Unity scene with a wooden board and an apple' }],
  },
  arm: {
    title: 'Robot Arm', year: '2026', type: 'Robot arm', kinds: ['object'], cut: 'cover-arm', course: 'OK Robot, NYU ITP',
    text: 'A human-shaped arm that starts to move when its camera sees a face. I modelled the shell, built it and wrote the code.',
    facts: [['With', 'Shentong (idea)'], ['Made with', 'Two ESP32 boards, LeRobot joints, hand model from the web']],
    figs: [{ img: 'play-arm-2', cap: 'Shell and joints in CAD.', alt: 'CAD render of a forearm, upper arm and hand' }, { img: 'play-arm', cap: 'The built arm.', alt: 'A 3D-printed arm with a realistic hand and visible motors lies on a table' }],
  },
  crank: {
    title: 'Paper Crank', year: '2026', type: 'Paper mechanism', kinds: ['object'], cut: 'cover-crank', course: 'Automatons, NYU ITP',
    text: 'A cardboard crank and slider that pulls folded paper open and pushes it shut again. A first test for an automaton.',
    facts: [['Made with', 'Cardboard and paper']],
    figs: [{ video: 'play-crank', img: 'play-crank', alt: 'Hands turn a cardboard crank and a strip of folded paper opens and closes' }],
  },
  switch: {
    title: 'Pull Switch', year: '2026', type: 'Wearable light switch', kinds: ['object'], cut: 'cover-switch', course: 'Connected Devices, NYU ITP',
    text: 'A wristband that turns a lamp on or off when you pull at the air, as if a cord were hanging there.',
    facts: [['Made with', 'Arduino with a motion sensor, smart lamp']],
    figs: [{ img: 'play-switch', alt: 'An Arduino board in a white 3D-printed case on a grey woven wristband' }, { img: 'play-switch-2', cap: 'The full idea also lets you pick the lamp by looking at it. That part is only a sketch.', alt: 'Sketch of a person looking at a lamp and pulling with one hand' }],
  },
  bin: {
    title: 'Battery Bin', year: '2026', type: 'Talking bin', kinds: ['object'], cut: 'cover-bin', course: 'OK Robot, NYU ITP',
    text: 'A bin that looks at what you throw in and answers out loud. It tells batteries from other waste, because batteries should not go in the general bin.',
    facts: [['With', 'Shentong'], ['Made with', 'Arduino, webcam, Teachable Machine, p5.js, 3D print'], ['Status', 'Recognition works. The part that throws waste back out was dropped.']],
    figs: [{ video: 'arc-bin', img: 'arc-bin', cap: 'Test with paper and a battery. The video has no sound.', alt: 'Paper and then a battery lie in the upper tray of a white bin' }, { img: 'arc-bin-2', cap: 'Section in CAD, with the planned mechanism below the tray.', alt: 'Coloured CAD section of the bin' }],
  },
  kitchen: {
    title: 'Kitchen Safety Monitor', year: '2026', type: 'Sensor and dashboard', kinds: ['object', 'code'], cut: 'cover-kitchen', course: 'Connected Devices, NYU ITP',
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
  portrait: {
    title: 'Self-Portrait in Dots', year: '2025', type: 'p5.js sketch', kinds: ['code'], cut: 'cover-portrait', course: ICM,
    text: 'The first assignment was a self-portrait. I wanted to look blurry and easy to miss, so the sketch reads colours from a photo and draws each one as a circle of random size.',
    facts: [['Made with', 'p5.js']], links: [['Open the sketch', p5('42iMRKLxW')]],
    figs: [{ img: 'play-portrait', alt: 'A portrait made of overlapping coloured circles on black' }],
  },
  cone: {
    title: 'Follow the Mouse', year: '2025', type: 'p5.js sketch', kinds: ['code'], cut: 'cover-cone', course: ICM,
    text: 'A soft cone that always leans towards the mouse. It stretches when the mouse moves away, and its colour changes every time the sketch starts.',
    facts: [['Made with', 'p5.js'], ['Based on', '<a href="https://openprocessing.org/sketch/1214064">210608 by Sayama</a>, CC BY-NC-SA 4.0. I kept the function that draws one cone and changed how it moves.']], links: [['Open the sketch', p5('AfkEyryhQ')]],
    figs: [{ video: 'play-cone', img: 'play-cone', cap: 'Recorded from the code, with a mouse path added for the video.', alt: 'A grey cone with an orange tip turns and stretches on white' }],
  },
  roads: {
    title: 'Two Roads', year: '2025', type: 'p5.js sketch', kinds: ['code'], cut: 'cover-roads', course: ICM,
    text: 'Two roads grow from the middle of the screen, a little different each time. Click the end of one to choose it. I made this opening scene and the roads.',
    facts: [['With', 'Jerome (the animations behind the roads)'], ['Made with', 'p5.js'], ['Reference', '<a href="https://openprocessing.org/sketch/2354159">A branching sketch on OpenProcessing</a>']], links: [['Open the sketch', 'https://editor.p5js.org/yh6371/sketches/f5O_5sXLP']],
    figs: [{ img: 'play-roads', alt: 'A grey tiled road and a road of coloured dots grow in opposite directions' }],
  },
  flow: {
    title: 'Flow Lines', year: '2025', type: 'p5.js sketch', kinds: ['code'], cut: 'cover-flow', course: ICM,
    text: 'Hundreds of dots leave the left edge and follow the same invisible current. Each keeps its own colour, so together they draw the waves.',
    facts: [['Made with', 'p5.js, a vector field from sine waves and noise']], links: [['Open the sketch', p5('ECVE0Y5fQ')]],
    figs: [{ img: 'play-flow', alt: 'Rainbow-coloured dots form waves on black' }],
  },
  garden: {
    title: 'Life Garden', year: '2025', type: 'p5.js sketch', kinds: ['code'], cut: 'cover-garden', course: `${ICM}, midterm`,
    text: 'Conway’s Game of Life, where cells that survive grow up and bloom into one of three flowers. A cell that dies leaves a small cross. Click to plant a ring and see what it does to its neighbours.',
    facts: [['Made with', 'p5.js. The basic game follows a video tutorial, written with help from AI.']], links: [['Open the sketch', p5('kgjoSqi_u')]],
    figs: [{ video: 'play-garden', img: 'play-garden', cap: 'Recorded from the code. Two rings are planted along the way.', alt: 'Green cells spread over white and turn into small red, blue and orange flowers' }],
  },
  rhythm: {
    title: 'Four-Key Rhythm', year: '2025', type: 'Browser game', kinds: ['code'], cut: 'cover-rhythm', course: ICM,
    text: 'A rhythm game for four keys. The second version listens to a song, finds its beats and turns them into falling notes, and a hit bursts into sparks.',
    facts: [['Made with', 'p5.js and p5.sound, first version with help from ChatGPT']], links: [['Play the second version', p5('jDtkEMNqM')], ['First version', p5('Z9gIyIwkA')]],
    figs: [{ img: 'play-rhythm-2', cap: 'First version.', alt: 'Blue and green circles fall in four lanes towards a yellow line' }, { img: 'play-rhythm', cap: 'Second version, with sparks after a hit.', alt: 'Green circles fall in the second of four lanes above yellow sparks' }],
  },
  life: {
    title: 'Game of Music Life', year: '2025', type: 'Music sketch', kinds: ['code'], cut: 'cover-life', course: `${ICM}, final weeks`,
    text: 'Conway’s Game of Life turned into a score. The grid freezes block by block, each block becomes a note, and the finished pattern plays as a loop.',
    facts: [['Made with', 'p5.js, final version written with help from Gemini']], links: [['Play it with sound', p5('xYElfG36N')], ['First version', p5('z6kcivP7c')]],
    figs: [{ video: 'play-life', img: 'play-life', cap: 'Final version. The video has no sound.', alt: 'Green cells move on a black grid and turn white, block by block, with note names' }, { img: 'play-life-1', cap: 'First version: a bar scans the grid, and the height of a cell decides melody, chord or bass.', alt: 'Blue and green cells on a black grid with a grey scanning bar' }],
  },
  vase: {
    title: 'Melting Vase Maker', year: '2023', type: 'Low-tech machine', kinds: ['object'], cut: 'cover-vase', course: 'Low Tech Factory, XJTLU',
    text: 'A hand-built machine that makes vases. A block of foam turns and rises while grinders cut into it, and the small errors leave a flowing pattern. No two come out the same.',
    facts: [['Credit', 'Group work'], ['Made with', 'Wood, electric turntable, grinders, dense foam'], ['Inspired by', '“Cutting Edge” by Martijn Rigters']],
    figs: [{ img: 'arc-vase', cap: 'Vases made by the machine.', alt: 'White vases with orange, pink and green grooves holding flowers' }, { img: 'arc-vase-3', cap: 'The machine.', alt: 'A wooden frame with a turntable, two grinders and a crank' }, { img: 'arc-vase-2', cap: 'More results.', alt: 'A group of carved foam vases on black' }],
  },
  bag: {
    title: 'Deconstruction and Reorganisation', year: '', when: 'Between 2020 and 2024', type: 'Textile system', kinds: ['object'], cut: 'cover-bag', course: 'Industrial Design, XJTLU',
    text: 'Cutting clothes leaves scraps that factories throw away. Here they become small pieces that lock together, as a bag or as a pattern on a jacket.',
    facts: [['Status', 'Material tests and renders']],
    figs: [{ img: 'arc-bag', cap: 'The pieces on a garment.', alt: 'Render of a figure in a hoodie covered with interlocking pieces' }, { img: 'arc-bag-2', cap: 'Tests with fabric and paper, and a bag.', alt: 'Six photos of interlocking pieces in different shapes and colours' }, { img: 'arc-bag-3', cap: 'Sketches.', alt: 'Sketches of garments, bags and grids' }],
  },
  posters: {
    title: 'Posters', year: '', when: 'Between 2020 and 2024', type: 'Posters and infographics', kinds: ['graphic'], cut: 'cover-posters', course: 'XJTLU, course work and student events',
    text: 'Posters that explain how something is made, how it works, or what is on.',
    facts: [['With', 'Yiyun Liang, Zhe Zhang and Hongfei Xu on FAS²-YCLE']],
    small: true,
    figs: [{ img: 'arc-poster-1', cap: 'How a running shoe is made.', alt: 'Drawing of small workers building a giant shoe' }, { img: 'arc-poster-3', cap: 'Free to Charge, a hat that charges phones.', alt: 'Green poster with a folded solar hat' }, { img: 'arc-poster-4', cap: 'A dust separator for vacuum cleaners.', alt: 'Technical poster with tubes and arrows' }, { img: 'arc-poster-2', cap: 'FAS²-YCLE, the life of fashion waste.', alt: 'Dark isometric infographic of a fabric factory' }, { img: 'arc-poster-5', cap: 'Graduation show, 2024.', alt: 'Dark poster with glowing icons and the title Spectrums and Lenses' }, { img: 'arc-poster-6', cap: 'Running shoe, second version.', alt: 'Line drawing of a shoe with a blue arrow' }, { img: 'arc-poster-7', cap: 'Autumn festival of the student ACG club, 2021.', alt: 'Loud poster with a red-haired character' }],
  },
  renders: {
    title: 'Renders and Sketches', year: '', when: 'Before 2025', type: 'Product studies', kinds: ['object', 'graphic'], cut: 'cover-render', course: '',
    text: 'Smaller product studies that did not become full projects.',
    facts: [],
    small: true,
    figs: [{ img: 'arc-render', cap: 'Desktop device.', alt: 'Render of a red box with a dark slanted front' }, { img: 'arc-render-2', cap: 'Cargo bike with removable boxes.', alt: 'Yellow cargo bike with blue boxes' }, { img: 'arc-render-3', cap: 'Dragonfly aircraft, sketches.', alt: 'Sketches of an orange aircraft with dragonfly wings' }, { img: 'arc-render-4', cap: 'Dragonfly aircraft, model.', alt: 'Grey model of an aircraft with four long wings' }],
  },
  drawings: {
    title: 'Drawings', year: '', when: 'Before 2025', type: 'Character illustration', kinds: ['graphic'], cut: 'cover-drawings', course: '',
    text: 'I also draw characters. I sign them Stonesgate, 石门.',
    facts: [],
    small: true,
    figs: ['A figure with a black mask and golden horns', 'A samurai in modern gear on yellow', 'A figure with blue hair in a red and green storm', 'A knight with an orange scarf', 'A fighter in a red and blue coat', 'A cat in a red space suit', 'Two friends, one blowing bubble gum', 'A blond knight with a sword'].map((alt, i) => ({ img: `arc-draw-${i + 1}`, alt })),
  },
};

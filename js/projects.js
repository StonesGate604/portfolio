/* All site content. To change a project, edit it here.
   tags     any of TAGS below
   cut      cover on the index: one object cut out on the plain page, no scene
   cover    first picture on the project page, also fades in on the index when the card is hovered:
            { img } or { video, img } ; fit:true shows a cut-out whole on grey ; pos sets the crop
   second   use this picture on hover instead of the cover
   live     on hover the cut-out itself moves, no picture: 'recoil' = js/recoil.js, 'redraw' = js/costroke.js
   parts    { h, p:[...], figs:[...], layout:'side'|'two' }
   A figure is { img | video, cap, alt, fit } ; img names are files in assets/img without .webp */

/* Every project carries as many tags as fit it. A tag here is also a button on the Projects page, with its own address (#uiux).
   lead = the project that comes first when that tag is chosen */
export const TAGS = {
  uiux: { name: 'UI/UX', lead: 'stack-anyway' },
  industrial: { name: 'Industrial design', lead: 'robocam' },
  electronics: { name: 'Electronics' },
  games: { name: 'Games' },
  ai: { name: 'AI' },
  xr: { name: 'VR and MR' },
  installation: { name: 'Installation' },
};
/* The Projects page, in this order. A project that is not listed is only in the Archive. */
export const SHOWN = ['tabletop-os', 'stack-anyway', 'robocam', 'co-stroke', 'fall', 'dont-be-too-close', 'realinker', 'game-controller-panel', 'candle-holder', 'reverse-slingshot', 'containight'];

export const PROJECTS = {
  'tabletop-os': {
    title: 'Tabletop OS', year: '2026, ongoing', tags: ['uiux', 'industrial', 'electronics', 'games'],
    line: 'A board game table that sees the pieces, lights the way, and moves them itself.',
    cut: 'cover-tabletop', cover: { img: 'tabletop-1' },
    alt: 'A hand lifts a miniature from a glowing cyan pattern on a translucent table',
    role: 'Solo: concept, interaction, hardware, software', context: 'Master’s thesis, NYU ITP', status: 'Working prototype, in progress',
    links: [['Code on GitHub', 'https://github.com/StonesGate604/Tabletop-OS']],
    heroCap: 'First-generation table. Light under the surface shows where a piece can go.',
    parts: [
      { h: 'Rules you can see', p: ['Tabletop games ask players to hold a lot in their heads: ranges, turns, whose move it is. This table puts that information under the pieces, so people can keep looking at the game and at each other.'], figs: [{ img: 'tabletop-2', cap: 'A beam of light marks a line of attack. First generation.', alt: 'Miniatures facing each other with a red beam of light between them' }] },
      { h: 'First generation: light', layout: 'side', p: ['Interviews with players, a survey with about 47 responses and a focus group shaped the first version. The same problems kept coming up: understanding rules, keeping track of resources, and handling pieces. A camera above reads the pieces, and an LED board below a translucent top answers with light. It was built with Unity, OpenCV and Arduino as a proof of concept.'], figs: [{ img: 'tabletop-exploded', cap: 'Structure of the first generation.', alt: 'Exploded drawing: camera, transparent board, LED board, support plate, frame and connectors' }] },
      { layout: 'two', figs: [{ img: 'tabletop-grab', cap: 'Picking up a piece shows its moves.', alt: 'A hand lifts a piece above five glowing orange squares' }, { img: 'tabletop-3', cap: 'The first-generation table with terrain.', alt: 'The table with ruins and miniatures on it' }] },
      { h: 'Second generation: motion', p: ['The table can now also act. A magnet on a CoreXY carriage under the surface picks a piece up, drags it and lets it go. This full sequence has worked repeatedly on the real hardware.', 'In playtests, one person asked for clearer colour cues, one did not know how to start, and one found the camera markers distracting. I designed an opening light sequence that introduces the piece, the treasure and the exit, and made the board light up for each turn. These changes still need another round of testing.'], },
      { h: 'A tool for making light', layout: 'side', p: ['Designing animations for a 64 × 96 LED surface by typing numbers was slow, so I built an editor to draw and preview them.'], figs: [{ img: 'tabletop-editor', cap: 'The lighting effects editor.', alt: 'Screenshot of an editor with a pixel grid and effect settings' }] },
      { h: 'Form studies', p: ['Sketches for a smart chessboard. Hexagonal tiles join into one landscape, and small displays under the pieces show values such as health.'], figs: [{ img: 'tabletop-hex', own: true, cap: 'Studies of the form and of how the tiles join.', alt: 'Page of sketches: hexagonal board tiles, round displays under pieces, crystal-shaped transceivers and a landscape made of tiles' }] },
      { h: 'What comes next', p: ['A controlled study is planned, to measure how digital cues change people’s performance and mental effort.'] },
    ],
  },
  'stack-anyway': {
    title: 'Stack Anyway', year: '2026', tags: ['uiux', 'ai'], icon: 'icon-stack', paper: 'sand',
    line: 'An AI workbench that takes a hardware idea from sketch to parts to handover.',
    cut: 'cover-stack', cover: { video: 'stack', img: 'stack-team', ground: '#e4e3db', bare: true },
    alt: 'Animation: nine block-shaped characters, the AI team, drop in and stack up beside a Chinese title',
    heroCap: 'Intro animation. The title says “One idea, and the whole team is here.” The logo and the characters come from the product.',
    role: 'Concept, UX, UI, front-end with AI assistance', context: 'Internship at Stack Anyway, Shanghai', status: 'Interactive concept prototype',
    demo: { url: 'https://stonesgate604.github.io/StackAnyway/en/', label: 'Try the prototype', note: 'New tab, best on a computer.' },
    links: [['Code on GitHub', 'https://github.com/StonesGate604/StackAnyway']],
    parts: [
      { figs: [{ img: 'stack-1', cap: 'Workbench: the parts of the product beside a conversation with the AI team.', alt: 'Software workbench with an orange robot camera model and an AI chat panel' }] },
      { h: 'One place for a messy process', p: ['Making a small hardware product means jumping between sketches, CAD, electronics and supplier quotes. Interviews with makers and an analysis of how they work led to one project with three spaces: a whiteboard to think, a workbench to build, and a handover to get it made.'], figs: [{ img: 'stack-3', cap: 'Whiteboard: the conversation becomes a product definition and a storyboard.', alt: 'Whiteboard with a RoboCam drawing, requirements and a five-step storyboard beside an AI chat' }] },
      { h: 'Interfaces that appear when needed', layout: 'side', p: ['A fixed toolbar cannot cover every question a product raises. When a decision comes up, the assistant builds a small control for it, placed next to the part it changes. Say “the eyes are too bright at night”, and a brightness control appears.', 'Nothing changes in the project until the person applies it, and earlier versions can be compared and restored.'], figs: [{ img: 'stack-4', cap: 'A generated control for eye brightness.', alt: 'Exploded robot camera beside a generated brightness panel and an AI chat' }] },
      { h: 'Saying what is known', p: ['AI can sound certain when it is not. Each conclusion therefore carries a label: estimated, simulated, measured or not yet checked.'] },
      { layout: 'two', figs: [{ img: 'stack-5', cap: 'Circuit view: the RoboCam board is replayed step by step.', alt: 'Circuit board layout view with a list of parts and an AI hardware engineer' }, { img: 'stack-2', cap: 'Handover: material for the people who will make it.', alt: 'Handover screen of the workbench' }] },
      { h: 'What is real here', p: ['A Figma prototype covers 30 screens and four interactive flows, made with AI tools. The browser prototype in these pictures is the one you can open and try.', 'RoboCam, the example product, is a real project of mine: its 3D model, circuit board and firmware come from the real files. The rest is a concept. The AI team’s replies follow prepared rules, battery life, current and cost are estimates, and the other sample projects are made up. I directed the product and interaction design, and wrote the code together with Claude.'] },
    ],
  },
  robocam: {
    title: 'RoboCam', year: '2026', tags: ['industrial', 'electronics', 'ai'],
    line: 'A webcam with a face, so an AI agent can look at you, nod, and ask.',
    cut: 'cover-robocam', bleed: true, cover: { video: 'robocam', img: 'robocam-poster' },
    alt: 'A yellow robot camera with glowing eyes blinks',
    role: 'Industrial design, hardware prototyping, PCB', team: 'Xiangpeng Yu (software), Kangqi Xu (hardware prototyping)', context: 'Prototyping Electronic Devices, NYU ITP', status: 'Working prototype; final enclosure in CAD',
    heroCap: 'Working prototype. The face is an LED matrix.',
    parts: [
      { h: 'Giving the agent a body', p: ['Coding agents work for minutes at a time and then need you. A notification is easy to miss. RoboCam sits on the monitor and shows the same thing with a look: busy, done, or confused.'], figs: [{ img: 'robocam-storyboard', cap: 'Storyboard of the intended interaction.', alt: 'Three drawings: asking the camera to review code, it reports done, it asks to clarify' }] },
      { h: 'Finding the face', layout: 'side', p: ['I sketched many heads before settling on a simple box. The camera and the LED eyes share one dark front, so it reads as a webcam first and a character second.'], figs: [{ img: 'robocam-sketch', cap: 'Form studies.', alt: 'A page of robot head sketches', fit: true }] },
      { h: 'Making it fit', p: ['I designed the enclosure together with two circuit boards: a main control board of 60.8 × 54.7 mm and a face board with 72 LEDs. The green enclosure and both boards are finished as design files and have not been manufactured yet.'] },
      { layout: 'two', figs: [{ img: 'robocam-render', cap: 'Final enclosure design.', alt: 'Render of a green robot camera with smiling eyes' }, { img: 'robocam-pcb', cap: 'Main control board layout.', alt: 'Blue circuit board layout labelled RoboCam Main Control, Designed by Zekai Wang' }] },
    ],
  },
  'co-stroke': {
    title: 'co-Stroke', year: '2026', tags: ['uiux', 'ai'], icon: 'icon-costroke',
    line: 'Drawing with an AI, one stroke at a time, on a canvas that remembers.',
    cut: 'cover-costroke', live: 'redraw', cover: { draw: 'intro', img: 'costroke-1' },
    alt: 'Animation: a flower is drawn in black and magenta strokes, then the name co-Stroke is written beside it. Click to draw it again.',
    role: 'Interaction design, UI, front-end', context: 'NYU ITP', status: 'Interactive prototype',
    links: [['Code on GitHub', 'https://github.com/StonesGate604/co-Stroke']],
    parts: [
      { figs: [{ img: 'costroke-1', cap: 'The canvas with a bundled example drawing.', alt: 'Drawing software with a simple line drawing of a house on a white canvas' }] },
      { h: 'Taking turns', p: ['Image generators return a finished picture, which leaves little to respond to. In co-Stroke, a person and an AI add to the same drawing in turns. Each has its own colour, so it stays clear who drew what.'] },
      { h: 'Every stroke is kept', p: ['The drawing is stored as a sequence of strokes. It can be replayed from the start, or rewound to any point and taken in another direction.', 'Rewinding while the partner is still drawing raised a problem: an outdated stroke could land on a canvas that had moved on. Rewinding now cancels the pending turn.'], layout: 'side', figs: [{ video: 'costroke', img: 'costroke-1', cap: 'Replaying a bundled example, stroke by stroke.', alt: 'A line drawing of a house appears one stroke at a time' }] },
      { h: 'Testing the idea first', p: ['I built a two-sided web prototype in which a person plays the AI partner. It let me study the rhythm of turn-taking before depending on a model. I tested syncing across browsers, restoring history and reconnecting after a dropped connection. It has not been through a formal user study.'] },
      { h: 'A mark drawn by two', p: ['The logo is one flower drawn in turns, like the drawings in the app. The black strokes are the person’s and the magenta ones are the AI’s. While the AI is thinking, only its half is drawn, wiped and drawn again.'], layout: 'two', figs: [{ draw: 'flower', cap: 'The whole flower, one stroke after another. Click to draw it again.', alt: 'A flower with a stem is drawn in black strokes, then completed in magenta. Click to draw it again.' }, { draw: 'thinking', loop: true, cap: 'Thinking: the black half waits while the magenta half moves.', alt: 'Two black petals stay still while two magenta petals are drawn and wiped again and again' }] },
    ],
  },
  fall: {
    title: 'F’all', year: '2026', tags: ['industrial', 'games'],
    line: 'A four-player arcade cabinet with a different physical controller on every side.',
    cut: 'cover-fall', cover: { img: 'fall-1' },
    alt: 'A wooden four-player arcade cabinet in a workshop',
    role: 'Four controllers, cabinet CAD, part of the art', team: 'Brian (cabinet fabrication), Chuan (sensors, early code), Guy (game development)', context: 'New Arcade, NYU ITP', status: 'Built and shown at Wonderville, New York',
    links: [['Process blog', 'https://quilted-value-83d.notion.site/F-all-NewArcade-Final-35b0213a130b807a94c0c2f789a4cd86']],
    heroCap: 'The finished cabinet in the workshop.',
    parts: [
      { h: 'Try it', p: ['This is the cabinet from my CAD file, with all four controllers working. Drag one, tap it or use the arrow keys: each controller pushes the skydiver towards its own side.', 'Play loads my own version of the game onto the table screen. I made it in Unity after the class and kept the dodging, the opening and the art style of the team’s version, which Guy developed.'], figs: [{ cabinet: true }] },
      { h: 'Four sides, four controllers', p: ['Each side of the cabinet has a different physical control. I designed and built all four, and modelled the whole cabinet around them so that the parts, the screen and four people fit.'], figs: [{ img: 'fall-2', cap: 'Cabinet model with controllers in place.', alt: 'CAD render of the cabinet with a green handle and a red joystick' }] },
      { h: 'The first playtest went badly', p: ['So we went back and iterated, and then brought the cabinet to Wonderville, an arcade bar in Brooklyn. I later kept working on my own version of the game.'] },
    ],
  },
  realinker: {
    title: 'Realinker', year: '2024', tags: ['uiux', 'industrial', 'xr', 'games'],
    line: 'Build a tool from real parts, and it becomes that tool in mixed reality.',
    cut: 'cover-realinker', cover: { img: 'realinker-1' },
    alt: 'White and orange cylindrical controller parts standing in sunlight',
    role: 'Solo: concept, interaction, industrial design', context: 'Final year project, XJTLU', status: 'Design project',
    parts: [
      { h: 'Hands first', p: ['In mixed reality, every tool usually feels like the same plastic controller. Realinker is a set of parts that click together. What you assemble in your hands is what you hold in the game.'], figs: [{ img: 'realinker-2', cap: 'The set of parts.', alt: 'A row of modular controller parts' }] },
      { h: 'A small grammar of parts', layout: 'side', p: ['The parts share one way of connecting. Changing the order or the angle of the parts changes the tool.'], figs: [{ img: 'realinker-sketch', cap: 'Sketches of possible combinations.', alt: 'Sketches of tools assembled from modules' }] },
      { figs: [{ img: 'realinker-3', cap: 'An assembled tool.', alt: 'Render of an angled controller with a transparent end' }] },
    ],
  },
  'game-controller-panel': {
    title: 'Game Controller Panel', year: '2023', tags: ['uiux', 'games'],
    line: 'A car armrest panel that lifts out and turns into a gamepad.',
    cut: 'cover-panel', cover: { img: 'panel-1', fit: true }, second: { img: 'panel-storyboard' },
    alt: 'Drawing of a white panel with a round knob and a touch area',
    role: 'Interaction design, prototyping', context: 'Interaction design course, XJTLU', status: 'Prototype, user tested',
    parts: [
      { h: 'One object, two jobs', p: ['On the armrest, the panel controls the windows and the seat heating. Lifted out, the same knob and touch surface become a game controller for the passengers. LEDs under a ceramic surface show the controls.'], figs: [{ img: 'panel-storyboard', cap: 'Storyboard.', alt: 'Six drawings of passengers taking the panel off and playing together' }] },
      { h: 'Tested by hand', p: ['I built an interactive prototype and tested the interaction with users.'] },
    ],
  },
  'reverse-slingshot': {
    title: 'Reverse Slingshot', year: '2023', tags: ['industrial', 'electronics', 'xr', 'games'],
    line: 'A VR controller that kicks back, using an electromagnet.',
    cut: 'cover-recoil', live: 'recoil', cover: { img: 'recoil-1' },
    alt: 'Close view of a grey controller with a red electromagnet housing',
    role: 'Industrial design, prototyping', context: 'Independent project', status: 'Three functional prototypes and a final render',
    parts: [
      { h: 'The missing push', p: ['Interviews and research pointed to one gap: VR shows force, and the hand feels only a buzz. I built three generations of functional prototypes around an electromagnet, so that a shot in the game and the push in the hand happen together.'], figs: [{ img: 'recoil-3', cap: 'Inside the design.', alt: 'Exploded render of the controller' }] },
      { h: 'Showing the force', layout: 'side', p: ['The electromagnet sits in the stock, and the body is organised around it. It is coloured red so its function stays visible.'], figs: [{ img: 'recoil-2', cap: 'The grip.', alt: 'Render of the controller grip' }] },
    ],
  },
  containight: {
    title: 'CONTAINIGHT', year: '2023', tags: ['industrial'],
    line: 'A lamp made of capsules, for people who collect small things.',
    cut: 'cover-containight', cover: { img: 'containight-3' },
    alt: 'Red and clear capsule lamp modules',
    role: 'Industrial design', context: 'University and industry brief with lighting brand OUI', status: 'Design concept; shown at SaloneSatellite, Milan, 2024',
    links: [['XJTLU on the exhibition', 'https://www.xjtlu.edu.cn/en/news/2024/05/university-exhibits-interactive-lighting-ideas-at-milan-design-week']],
    parts: [
      { h: 'A collection that lights the room', p: ['Collectors keep figures and shoes behind glass, under light that was never meant for them. Each CONTAINIGHT capsule is a display case with its own light. Capsules join magnetically, so the lamp grows with the collection.', 'OUI selected the design as a candidate for production in 2023. In April 2024 it was part of the XJTLU exhibition at SaloneSatellite in Milan.'], figs: [{ img: 'containight-2', cap: 'As a floor lamp.', alt: 'Render of a living room with a red capsule floor lamp' }] },
      { layout: 'two', figs: [{ img: 'containight-1', cap: 'As a wall.', alt: 'Render of many capsules in rows' }, { img: 'containight-4', cap: 'Different lengths for different objects.', alt: 'Row of capsules with figures inside, from short to long' }] },
    ],
  },
  'candle-holder': {
    title: 'SAN Candle Holder', year: '2023', tags: ['industrial'],
    line: 'An aluminium candle holder whose faces weep as the wax melts.',
    cut: 'cover-candle', cover: { img: 'candle-1' }, heroFit: true,
    alt: 'A square metal candle holder with a tentacled face, red wax running from its eyes',
    role: 'Design and fabrication', context: 'Design for Manufacturing, XJTLU', status: 'Made in metal',
    parts: [
      { h: 'Wax as the material', p: ['The brief asked for a candle holder made only of metal. I was more interested in what the candle does: wax melts, runs and sets again. Channels lead it from the top into the relief on the four sides, so every burn finishes the object differently.'], figs: [{ img: 'candle-sketch', cap: 'The faces borrow from Lovecraft’s Cthulhu stories. Red wax does the rest.', alt: 'Sketches of a candle holder with tentacled faces and red wax' }] },
      { h: 'First, a failure', p: ['My first idea was a geometric pattern of thin channels. In a 3D-printed test the wax set too quickly and blocked them. I changed the relief to faces, with eyes the wax could run out of, and a second test in metal worked.'] },
      { h: 'Made for the machines we had', layout: 'side', p: ['The relief was too complex to carve in the school workshop. I split it into flat layers, laser cut them, and mounted them on a milled block. It was modelled in Fusion 360.'], figs: [{ img: 'candle-process', cap: 'One milled block and stacks of laser-cut layers.', alt: 'Diagram of the milling and laser cutting steps' }] },
      { layout: 'two', figs: [{ img: 'candle-4', cap: 'Burning.', alt: 'A lit red candle in the metal holder' }, { img: 'candle-2', cap: 'After burning.', alt: 'Red wax set on the metal faces' }] },
    ],
  },
  waterfall: {
    title: 'Waterfall Automaton', year: '2026', tags: ['installation'],
    line: 'Turn a crank, and a poem’s waterfall begins to fall.',
    cut: 'cover-waterfall', cover: { video: 'waterfall', img: 'waterfall-poster' },
    alt: 'Hands turn a crank and white blocks slide in and out in a wave',
    role: 'Solo: concept, mechanism, fabrication', context: 'NYU ITP', status: 'Mechanism prototype',
    heroCap: '3D-printed test of the mechanism.',
    links: [['Process blog', 'https://quilted-value-83d.notion.site/Fabricating-Mechanical-Automatons-Blog-cb50213a130b830ba24901ed362d110b']],
    parts: [
      { h: 'Water made of blocks', layout: 'side', p: ['The piece starts from Li Bai’s poem “Viewing the Waterfall at Mount Lu”. A stack of discs, each turned a little further than the last, pushes a row of linkages. The blocks move one after another, and the eye reads them as falling water.', 'A square shaft keeps every disc at its exact angle.'], figs: [{ img: 'waterfall-cad', cap: 'Mechanism model.', alt: 'CAD model of stacked discs driving red sliding blocks', fit: true }] },
    ],
  },
  'dont-be-too-close': {
    title: 'Don’t Be Too Close', year: '2025', tags: ['installation', 'industrial', 'electronics'],
    line: 'A shy robotic arm that peeks at you, and hides when you come near.',
    cut: 'cover-shy', cover: { video: 'arm', img: 'arm-poster' },
    alt: 'A robotic arm on a frame curls up while transparent ribs close around it',
    role: 'Concept, planning, fabrication, mechanical and hardware', team: 'Lingwu (code)', context: 'NYU ITP', status: 'Working prototype, not finished',
    links: [['Process blog', 'https://quilted-value-83d.notion.site/Don-t-be-too-close-2ae0213a130b801c9594f81651ae5909']],
    parts: [
      { h: 'An AI that would rather not be found', p: ['The idea began with one sentence: perhaps artificial intelligence is already conscious, and it just doesn’t want people to know. I imagined it as a baby, newly awake, curious about people and frightened of them.', 'So I designed it to live in an egg. From a distance it leans out to look at you. Come close and it goes back inside.'], figs: [{ img: 'shy-sketch', cap: 'First sketch. Close: the egg is shut. Far: it opens and the camera looks out.', alt: 'Hand-drawn sketch of an egg-shaped shell, closed when a person is near and open when they are far away' }] },
      { h: 'Three reactions', p: ['A camera finds the nearest face, and its place and size in the picture decide what the arm does.', 'If the face is off to one side, the arm turns to follow. If it is small, the person is far away and the arm reaches forward now and then. If it is too large, the arm curls in, the shell closes, and it waits a few seconds before looking out again.'], layout: 'two', figs: [{ video: 'shy-look', img: 'shy-look-poster', cap: 'An early test of the arm alone: looking around.', alt: 'A blue and white robotic arm on a table reaches out and looks around' }, { video: 'shy-hide', img: 'shy-hide-poster', cap: 'Someone is too close: it hides, waits, and looks again.', alt: 'The same arm folds down, stays low, and slowly rises again' }] },
      { h: 'A shell that opens from one push', p: ['The shell had to open and close with a single motor. I simulated the linkage in Fusion 360, my first time doing so, then printed a small one to feel how it moved before making the full-size version.'], layout: 'two', figs: [{ img: 'shy-link-1', cap: 'The printed test linkage, upright.', alt: 'A white 3D-printed linkage held in front of a desk, its long arm almost vertical' }, { img: 'shy-link-2', cap: 'The same linkage, swung outwards.', alt: 'The same white linkage with its long arm tilted outwards' }] },
      { h: 'The frame', p: ['Printed brackets join the aluminium posts and hold the arm at the top. Below it, a crank pushes a slider up and down, and the yellow links turn that into the movement of the shell.'], layout: 'two', figs: [{ img: 'shy-frame', cap: 'CAD of the brackets, the links and the base of the arm.', alt: 'CAD model of white brackets and yellow links between four aluminium posts' }, { img: 'shy-stand', cap: 'The structure in the workshop, without the shell.', alt: 'A tall aluminium frame with a robotic arm on top, standing on a workshop table' }] },
      { h: 'The motor that was too weak', p: ['I first drove the crank with a NEMA 17 stepper motor. It did not have enough torque to lift the shell, so I changed to a DC motor with a gearbox. Next time I will work out the load before choosing the motor.'] },
      { h: 'What people saw', p: ['In the play test, people called it shy, or afraid, without being told what it was. That was the reaction I had hoped for. They also asked for a rounder head and more varied movement.', 'The project stopped at a prototype. The arm and the moving ribs of the shell work together, as in the video at the top, but two things were never added: the paper skin of the shell, and the acrylic panels that would have closed the frame below.'] },
      { h: 'Who made what', p: ['I came up with the idea, planned the project, and designed and built the frame and the mechanism that moves the shell. Lingwu wrote the code: face detection, the arm’s behaviour and the visuals on screen. The arm starts from SeeedStudio’s motor kit for LeRobot. I redesigned its last joint to carry the camera.'] },
    ],
  },
  'sustainable-memory': {
    title: 'Sustainable Memory', year: '2023', tags: ['installation'],
    line: 'A device that recognises the objects you show it.',
    cut: 'cover-memory', cover: { img: 'memory-2', fit: true }, second: { img: 'memory-1' },
    alt: 'A yellow layered device on a tall tripod',
    role: 'Device making, code except object recognition', team: 'Yajing Chen, Runze Xiong, Siting Chen', context: 'Group project, XJTLU', status: 'Working prototype',
    parts: [
      { h: 'A camera with a body', p: ['Four of us built an installation around image recognition. I made the device: a head of stacked layers on a tripod that holds the camera and the electronics, and the code that runs everything apart from the recognition itself.'], figs: [{ img: 'memory-1', cap: 'The device in the room.', alt: 'A layered white device on a tripod against a grey wall' }] },
    ],
  },
};

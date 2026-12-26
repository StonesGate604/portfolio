/* All site content. To change a project, edit it here.
   tags     uiux | industrial | installation (a project can have several)
   cover    { img } or { video, img } ; fit:true shows a cut-out whole on grey ; pos sets the crop
   second   picture that fades in when the card is hovered
   parts    { h, p:[...], figs:[...], layout:'side'|'two' }
   A figure is { img | video, cap, alt, fit } ; img names are files in assets/img without .webp */

export const FILTERS = [
  { id: 'work', name: 'All' },
  { id: 'uiux', name: 'UI/UX', order: ['stack-anyway', 'co-stroke', 'tabletop-os', 'game-controller-panel', 'realinker'] },
  { id: 'industrial', name: 'Industrial', order: ['robocam', 'tabletop-os', 'fall', 'realinker', 'recoil-controller', 'containight'] },
  { id: 'installation', name: 'Installation', order: ['fall', 'waterfall', 'dont-be-too-close', 'sustainable-memory'] },
];
export const TAGS = { uiux: 'UI/UX', industrial: 'Industrial', installation: 'Installation' };
export const FEATURED = ['tabletop-os', 'stack-anyway', 'robocam', 'co-stroke', 'fall', 'realinker'];

export const PROJECTS = {
  'tabletop-os': {
    title: 'Tabletop OS', year: '2026, ongoing', tags: ['uiux', 'industrial'],
    line: 'A board game table that sees the pieces, lights the way, and moves them itself.',
    cover: { img: 'tabletop-1' }, second: { img: 'tabletop-2' },
    alt: 'A hand lifts a miniature from a glowing cyan pattern on a translucent table',
    role: 'Solo: concept, interaction, hardware, software', context: 'Master’s thesis, NYU ITP', status: 'Working prototype, in progress',
    links: [['Code on GitHub', 'https://github.com/StonesGate604/Tabletop-OS']],
    heroCap: 'First-generation table. Light under the surface shows where a piece can go.',
    parts: [
      { h: 'Rules you can see', p: ['Tabletop games ask players to hold a lot in their heads: ranges, turns, whose move it is. This table puts that information under the pieces, so people can keep looking at the game and at each other.'], figs: [{ img: 'tabletop-2', cap: 'A beam of light marks a line of attack. First generation.', alt: 'Miniatures facing each other with a red beam of light between them' }] },
      { h: 'First generation: light', layout: 'side', p: ['Interviews, a survey and a focus group shaped the first version. A camera above reads the pieces, and an LED board below a translucent top answers with light. It was built with Unity, OpenCV and Arduino as a proof of concept.'], figs: [{ img: 'tabletop-exploded', cap: 'Structure of the first generation.', alt: 'Exploded drawing: camera, transparent board, LED board, support plate, frame and connectors' }] },
      { layout: 'two', figs: [{ img: 'tabletop-grab', cap: 'Picking up a piece shows its moves.', alt: 'A hand lifts a piece above five glowing orange squares' }, { img: 'tabletop-3', cap: 'The first-generation table with terrain.', alt: 'The table with ruins and miniatures on it' }] },
      { h: 'Second generation: motion', p: ['The table can now also act. A magnet on a CoreXY carriage under the surface picks a piece up, drags it and lets it go. This full sequence has worked repeatedly on the real hardware.', 'In playtests, one person asked for clearer colour cues, one did not know how to start, and one found the camera markers distracting. I designed an opening light sequence that introduces the piece, the treasure and the exit, and made the board light up for each turn. These changes still need another round of testing.'], },
      { h: 'A tool for making light', layout: 'side', p: ['Designing animations for a 64 × 96 LED surface by typing numbers was slow, so I built an editor to draw and preview them.'], figs: [{ img: 'tabletop-editor', cap: 'The lighting effects editor.', alt: 'Screenshot of an editor with a pixel grid and effect settings' }] },
    ],
  },
  'stack-anyway': {
    title: 'Stack Anyway', year: '2026', tags: ['uiux'],
    line: 'An AI workbench that takes a hardware idea from sketch to parts to handover.',
    cover: { img: 'stack-1' }, second: { img: 'stack-2' },
    alt: 'Software workbench with an orange robot camera model and an AI chat panel',
    role: 'Solo: concept, UX, UI, front-end with AI assistance', context: 'Personal project', status: 'Interactive concept prototype',
    links: [['Code on GitHub', 'https://github.com/StonesGate604/StackAnyway']],
    parts: [
      { h: 'One place for a messy process', p: ['Making a small hardware product means jumping between sketches, CAD, electronics and supplier quotes. Stack Anyway keeps them in one project with three spaces: a whiteboard to think, a workbench to build, and a handover to get it made.'], figs: [{ img: 'stack-3', cap: 'Whiteboard: where a project starts.', alt: 'An empty whiteboard with an AI chat panel' }] },
      { h: 'Interfaces that appear when needed', layout: 'side', p: ['A fixed toolbar cannot cover every question a product raises. When a decision comes up, the assistant builds a small control for it, placed next to the part it changes.', 'AI can sound certain when it is not. Each conclusion therefore carries a label: estimated, simulated, measured or not yet checked.'], figs: [{ img: 'stack-2', cap: 'Handover: what is ready, and what still needs proof.', alt: 'Handover screen of the workbench' }] },
      { h: 'What is real here', p: ['This is a concept prototype. The conversation is scripted and the engineering numbers are estimates. The example product is RoboCam, a real project of mine. I directed the product and interaction design, and wrote the code together with Claude.'] },
    ],
  },
  robocam: {
    title: 'RoboCam', year: '2026', tags: ['industrial'],
    line: 'A webcam with a face, so an AI agent can look at you, nod, and ask.',
    cover: { video: 'robocam', img: 'robocam-poster' },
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
    title: 'co-Stroke', year: '2026', tags: ['uiux'],
    line: 'Drawing with an AI, one stroke at a time, on a canvas that remembers.',
    cover: { img: 'costroke-1', pos: '14% 50%' },
    alt: 'Drawing software with a simple line drawing of a house on a white canvas',
    role: 'Interaction design, UI, front-end', context: 'NYU ITP', status: 'Interactive prototype',
    links: [['Code on GitHub', 'https://github.com/StonesGate604/co-Stroke']],
    heroCap: 'The canvas with a bundled example drawing.',
    parts: [
      { h: 'Taking turns', p: ['Image generators return a finished picture, which leaves little to respond to. In co-Stroke, a person and an AI add to the same drawing in turns. Each has its own colour, so it stays clear who drew what.'] },
      { h: 'Every stroke is kept', p: ['The drawing is stored as a sequence of strokes. It can be replayed from the start, or rewound to any point and taken in another direction. The process becomes something you can look back on and discuss.'] },
      { h: 'Testing the idea first', p: ['The interaction was explored as a Wizard-of-Oz prototype, which let me study the rhythm of turn-taking before depending on a model. It has not been through a formal user study.'] },
    ],
  },
  fall: {
    title: 'F’all', year: '2026', tags: ['industrial', 'installation'],
    line: 'A four-player arcade cabinet with a different physical controller on every side.',
    cover: { img: 'fall-1' }, second: { img: 'fall-2' },
    alt: 'A wooden four-player arcade cabinet in a workshop',
    role: 'Four controllers, cabinet CAD, part of the art', team: 'Brian (cabinet fabrication), Chuan (sensors, early code), Guy (game development)', context: 'New Arcade, NYU ITP', status: 'Built and shown at Wonderville, New York',
    heroCap: 'The finished cabinet in the workshop.',
    parts: [
      { h: 'Four sides, four controllers', p: ['Each side of the cabinet has a different physical control. I designed and built all four, and modelled the whole cabinet around them so that the parts, the screen and four people fit.'], figs: [{ img: 'fall-2', cap: 'Cabinet model with controllers in place.', alt: 'CAD render of the cabinet with a green handle and a red joystick' }] },
      { h: 'The first playtest went badly', p: ['So we went back and iterated, and then brought the cabinet to Wonderville, an arcade bar in Brooklyn. I later kept working on my own version of the game.'] },
    ],
  },
  realinker: {
    title: 'Realinker', year: '2024', tags: ['uiux', 'industrial'],
    line: 'Build a tool from real parts, and it becomes that tool in mixed reality.',
    cover: { img: 'realinker-1' }, second: { img: 'realinker-3' },
    alt: 'White and orange cylindrical controller parts standing in sunlight',
    role: 'Solo: concept, interaction, industrial design', context: 'Final year project, XJTLU', status: 'Design project',
    parts: [
      { h: 'Hands first', p: ['In mixed reality, every tool usually feels like the same plastic controller. Realinker is a set of parts that click together. What you assemble in your hands is what you hold in the game.'], figs: [{ img: 'realinker-2', cap: 'The set of parts.', alt: 'A row of modular controller parts' }] },
      { h: 'A small grammar of parts', layout: 'side', p: ['The parts share one way of connecting. Changing the order or the angle of the parts changes the tool.'], figs: [{ img: 'realinker-sketch', cap: 'Sketches of possible combinations.', alt: 'Sketches of tools assembled from modules' }] },
      { figs: [{ img: 'realinker-3', cap: 'An assembled tool.', alt: 'Render of an angled controller with a transparent end' }] },
    ],
  },
  'game-controller-panel': {
    title: 'Game Controller Panel', year: '2023', tags: ['uiux'],
    line: 'A car armrest panel that lifts out and turns into a gamepad.',
    cover: { img: 'panel-1', fit: true }, second: { img: 'panel-storyboard' },
    alt: 'Drawing of a white panel with a round knob and a touch area',
    role: 'Interaction design, prototyping', context: 'Interaction design course, XJTLU', status: 'Prototype, user tested',
    parts: [
      { h: 'One object, two jobs', p: ['On the armrest, the panel controls the windows and the seat heating. Lifted out, the same knob and touch surface become a game controller for the passengers. LEDs under a ceramic surface show the controls.'], figs: [{ img: 'panel-storyboard', cap: 'Storyboard.', alt: 'Six drawings of passengers taking the panel off and playing together' }] },
      { h: 'Tested by hand', p: ['I built an interactive prototype and tested the interaction with users.'] },
    ],
  },
  'recoil-controller': {
    title: 'VR Recoil Controller', year: '', tags: ['industrial'],
    line: 'A VR controller that kicks back, using an electromagnet.',
    cover: { img: 'recoil-1' }, second: { img: 'recoil-3' },
    alt: 'Close view of a grey controller with a red electromagnet housing',
    role: 'Industrial design, prototyping', context: 'Design project', status: 'Three test rigs and a final render',
    parts: [
      { h: 'The missing push', p: ['Interviews and research pointed to one gap: VR shows force, and the hand feels only a buzz. I built three generations of electromagnet test rigs to find out how much push a hand-held device could give.'], figs: [{ img: 'recoil-3', cap: 'Inside the design.', alt: 'Exploded render of the controller' }] },
      { h: 'Showing the force', layout: 'side', p: ['The body is organised around the coil, with the electromagnet in red so its function stays visible.'], figs: [{ img: 'recoil-2', cap: 'The grip.', alt: 'Render of the controller grip' }] },
    ],
  },
  containight: {
    title: 'CONTAINIGHT', year: '2023', tags: ['industrial'],
    line: 'A lamp made of capsules, for people who collect small things.',
    cover: { img: 'containight-3' }, second: { img: 'containight-2' },
    alt: 'Red and clear capsule lamp modules',
    role: 'Industrial design', context: 'University and industry brief with lighting brand OUI', status: 'Design concept, rendered',
    parts: [
      { h: 'A collection that lights the room', p: ['Collectors keep figures and shoes behind glass, under light that was never meant for them. Each CONTAINIGHT capsule is a display case with its own light. Capsules join magnetically, so the lamp grows with the collection.'], figs: [{ img: 'containight-2', cap: 'As a floor lamp.', alt: 'Render of a living room with a red capsule floor lamp' }] },
      { layout: 'two', figs: [{ img: 'containight-1', cap: 'As a wall.', alt: 'Render of many capsules in rows' }, { img: 'containight-4', cap: 'Different lengths for different objects.', alt: 'Row of capsules with figures inside, from short to long' }] },
    ],
  },
  waterfall: {
    title: 'Waterfall Automaton', year: '2026', tags: ['installation'],
    line: 'Turn a crank, and a poem’s waterfall begins to fall.',
    cover: { video: 'waterfall', img: 'waterfall-poster' },
    alt: 'Hands turn a crank and white blocks slide in and out in a wave',
    role: 'Solo: concept, mechanism, fabrication', context: 'NYU ITP', status: 'Mechanism prototype',
    heroCap: '3D-printed test of the mechanism.',
    parts: [
      { h: 'Water made of blocks', layout: 'side', p: ['The piece starts from Li Bai’s poem “Viewing the Waterfall at Mount Lu”. A stack of discs, each turned a little further than the last, pushes a row of linkages. The blocks move one after another, and the eye reads them as falling water.', 'A square shaft keeps every disc at its exact angle.'], figs: [{ img: 'waterfall-cad', cap: 'Mechanism model.', alt: 'CAD model of stacked discs driving red sliding blocks', fit: true }] },
    ],
  },
  'dont-be-too-close': {
    title: 'Don’t Be Too Close', year: '2025', tags: ['installation'],
    line: 'A shy robotic arm that peeks at you, and hides when you come near.',
    cover: { video: 'arm', img: 'arm-poster' },
    alt: 'A robotic arm on a frame curls up while transparent shells close around it',
    role: 'Concept, planning, fabrication, mechanical and hardware', team: 'Lingwu (code)', context: 'NYU ITP', status: 'Working installation',
    parts: [
      { h: 'Shyness as a mechanism', p: ['The arm looks around from inside a transparent shell. When someone walks up, it curls in and the shell closes.', 'Play testers described it as shy, or afraid.'] },
      { h: 'Built on', p: ['The arm is based on the SeeedStudio LeRobot kit. I designed and made the frame, the moving shell and the parts that join them.'] },
    ],
  },
  'sustainable-memory': {
    title: 'Sustainable Memory', year: '2023', tags: ['installation'],
    line: 'A device that recognises the objects you show it.',
    cover: { img: 'memory-2', fit: true }, second: { img: 'memory-1' },
    alt: 'A yellow layered device on a tall tripod',
    role: 'Device making, code except object recognition', team: 'Yajing Chen, Runze Xiong, Siting Chen', context: 'Group project, XJTLU', status: 'Working prototype',
    parts: [
      { h: 'A camera with a body', p: ['Four of us built an installation around image recognition. I made the device: a head of stacked layers on a tripod that holds the camera and the electronics, and the code that runs everything apart from the recognition itself.'], figs: [{ img: 'memory-1', cap: 'The device in the room.', alt: 'A layered white device on a tripod against a grey wall' }] },
    ],
  },
};

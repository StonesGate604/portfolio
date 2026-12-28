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
export const SHOWN = ['tabletop-os', 'stack-anyway', 'robocam', 'co-stroke', 'fall', 'dont-be-too-close', 'realinker', 'board-game-assistant', 'game-controller-panel', 'candle-holder', 'reverse-slingshot', 'containight'];

export const PROJECTS = {
  'tabletop-os': {
    title: 'Tabletop OS', year: '2026, ongoing', tags: ['uiux', 'industrial', 'electronics', 'games'],
    line: 'A board game table that sees the pieces, lights the way, and moves them itself.',
    cut: 'cover-tabletop-os', cover: { img: 'tabletop-g2' },
    alt: 'A translucent table with a blue and a red piece, a yellow chest and two white walls, wiring visible at the sides',
    role: 'Solo: concept, interaction, hardware, software', context: 'Master’s thesis, NYU ITP', status: 'Working prototype, in progress',
    links: [['Code on GitHub', 'https://github.com/StonesGate604/Tabletop-OS']],
    heroCap: 'The working prototype, still open at the sides.',
    parts: [
      { h: 'From advice to action', p: ['My earlier <a href="#board-game-assistant">Translucent Board Game Assistance System</a> could follow a hand and answer with light, but it could only advise. Tabletop OS can also change what is on the board.', 'A magnet rides on a CoreXY carriage under the surface. A servo lifts it to catch a piece, the carriage drags the piece, and the servo lets it go. This full sequence has worked repeatedly on the real hardware.'], figs: [{ img: 'tabletop-inside', cap: 'Seen from below, with two side panels moved away. The magnet carriage is orange.', alt: 'CAD model of an aluminium frame with rails, motors and an orange magnet mechanism under a dark LED surface' }] },
      { h: 'Why should a table move the pieces?', p: ['That was the question I kept hearing when I first showed it in class. People can move pieces with their hands, and that is part of the pleasure. I had built the mechanism before I had a reason for it.', 'So I gave it a role that a hand cannot play. In Patrol, a small stealth game, you move your own piece, collect the treasure and reach the exit. The table moves the guard. Your piece stays yours, and the opponent has a body of its own.'], figs: [{ img: 'tabletop-patrol', cap: 'First concept of Patrol. The key later became a treasure chest.', alt: 'Diagram of a grid board with two players, a guard, a key, an exit and walls, next to a legend' }] },
      { layout: 'two', figs: [{ video: 'tabletop-guard', img: 'tabletop-guard-poster', cap: 'The guard walks one square by itself.', alt: 'A red game piece slides slowly along the edge of the board with nobody touching it' }, { video: 'tabletop-reach', img: 'tabletop-reach-poster', cap: 'A hand comes near, and the squares it can move to light up green.', alt: 'A hand reaches for a blue piece and green squares light up around it' }] },
      { h: 'Three parts, tested one by one', p: ['I built the system in three parts, so each can be tested alone: a computer runs the camera, the rules and the picture, a Raspberry Pi drives the 64 × 96 LED surface, and an Arduino controls the motors and the limits that keep them safe.'] },
      { h: 'Pieces for a hand and a camera', p: ['I designed and printed a set for the game: a blue player, a red guard, a treasure chest, and walls that can be placed anywhere. The camera reads a printed marker on top of each moving piece and each wall.', 'The walls are part of the game, not decoration. When you rearrange them, the guard finds a new way around, and they block its view.'], figs: [{ img: 'tabletop-pieces', cap: 'The player and the guard, with their tracking markers.', alt: 'A red and a blue faceted game piece, each with a square black and white marker on top' }] },
      { h: 'What the first players told me', p: ['The first class session was not a fair test: the camera kept losing the markers. I fixed that first, and made the guard less predictable, because a fixed route gave players nothing to think about.', 'The next playtest was about the game itself. One tester pointed out that pieces and walls carry the same marker, so the walls look movable too. Another said the big markers broke the experience. And I was told that players need to know the goal before they start.'] },
      { h: 'Letting the board explain', layout: 'two', p: ['The light can carry some of this. A short opening now leads from the player to the treasure to the exit. After that, only the piece whose turn it is glows, which also hints at what can be moved.', 'These changes have not been tested with new players yet. The markers are still there: smaller or hidden ones have to be read just as reliably.'], figs: [{ video: 'tabletop-intro', img: 'tabletop-intro-poster', cap: 'Opening: a dashed line of light runs to the treasure, then to the exit.', alt: 'Dashes of blue and green light run across the board towards a green square in the corner' }, { video: 'tabletop-turn', img: 'tabletop-turn-poster', cap: 'The player moves, then the light passes to the guard.', alt: 'A hand moves the blue piece, then red light appears around the red piece' }] },
      { h: 'A tool for making light', layout: 'side', p: ['A tester found the first animations too simple, and typing numbers to improve them was slow. I built an editor to draw and preview effects for the LED surface, such as the guard’s field of view.'], figs: [{ img: 'tabletop-editor', cap: 'The lighting effects editor.', alt: 'Screenshot of an editor with a pixel grid and effect settings' }] },
      { h: 'Watching hands', p: ['I had assumed that people slide a piece or pinch it with two fingers. Then I watched chess players in Union Square. Some wrapped several fingers around the whole piece, like a small handle.', 'I had been asking how the table could read a gesture. Now I also ask how the shape of a piece invites one. I plan to make pieces that change one property at a time, starting with shape.'] },
      { h: 'What comes next', layout: 'two', p: ['The camera needs a stand and a new calibration whenever the table moves. I chose to work on that before the enclosure, which exists only as a CAD model. One idea, not built yet, is to put four small cameras in the corners of the table.', 'A controlled study is planned, to measure how digital cues change people’s performance and mental effort.'], figs: [{ img: 'tabletop-enclosure', cap: 'Enclosure design, CAD only.', alt: 'Render of a plain grey box with a black top surface' }, { img: 'tabletop-cameras', fit: true, cap: 'Idea: four cameras looking inwards from the corners.', alt: 'Line sketch of a table with a camera at each corner and orange sight lines meeting at a hand' }] },
    ],
  },
  'stack-anyway': {
    title: 'Stack Anyway', year: '2026', tags: ['uiux', 'ai'], icon: 'icon-stack', paper: 'sand',
    line: 'An AI workbench that takes a hardware idea from sketch to parts to handover.',
    cut: 'cover-stack', cover: { video: 'stack-en', img: 'stack-team-en', ground: '#e4e3db', bare: true },
    alt: 'Animation: nine block-shaped characters, the AI team, drop in and stack up beside the title “One idea, full team.”',
    heroCap: 'Intro animation. The logo and the characters come from the product.',
    role: 'Concept, UX, UI, front-end with AI assistance', context: 'Internship at Stack Anyway, Shanghai', status: 'Interactive concept prototype',
    demo: { url: 'https://stonesgate604.github.io/StackAnyway/en/', label: 'Try the prototype', note: 'New tab, best on a computer.', here: 'Runs on this page.' },
    links: [['Code on GitHub', 'https://github.com/StonesGate604/StackAnyway']],
    parts: [
      { h: 'Try it', p: ['This is the browser prototype itself. It opens on RoboCam, the example product: turn the model, switch between whiteboard, workbench and delivery, or ask the AI team for a change.'], app: { url: 'https://stonesgate604.github.io/StackAnyway/en/#project/robocam-v2', img: 'stack-1-en', alt: 'Software workbench with an orange robot camera model and an AI chat panel' } },
      { h: 'One place for a messy process', p: ['Making a small hardware product means jumping between sketches, CAD, electronics and supplier quotes. Interviews with makers and an analysis of how they work led to one project with three spaces: a whiteboard to think, a workbench to build, and a handover to get it made.'], figs: [{ img: 'stack-3-en', cap: 'Whiteboard: the conversation becomes a product definition and a storyboard.', alt: 'Whiteboard with a RoboCam drawing, requirements and a five-step storyboard beside an AI chat' }] },
      { h: 'Interfaces that appear when needed', layout: 'side', p: ['A fixed toolbar cannot cover every question a product raises. When a decision comes up, the assistant builds a small control for it, placed next to the part it changes. Say “the eyes are too bright at night”, and a brightness control appears.', 'Nothing changes in the project until the person applies it, and earlier versions can be compared and restored.'], figs: [{ img: 'stack-4-en', cap: 'A generated control for eye brightness.', alt: 'Exploded robot camera beside a generated brightness panel and an AI chat' }] },
      { h: 'Saying what is known', p: ['AI can sound certain when it is not. Each conclusion therefore carries a label: estimated, simulated, measured or not yet checked.'] },
      { layout: 'two', figs: [{ img: 'stack-5-en', cap: 'Circuit view: the RoboCam board is replayed step by step.', alt: 'Circuit board layout view with a list of parts and an AI hardware engineer' }, { img: 'stack-2-en', cap: 'Handover: material for the people who will make it.', alt: 'Handover screen of the workbench' }] },
      { h: 'What is real here', p: ['A Figma prototype covers 30 screens and four interactive flows, made with AI tools. The browser prototype in these pictures is the one you can try here.', 'RoboCam, the example product, is a real project of mine: its 3D model, circuit board and firmware come from the real files. The rest is a concept. The AI team’s replies follow prepared rules, battery life, current and cost are estimates, and the other sample projects are made up. I directed the product and interaction design, and wrote the code together with Claude.'] },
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
  'board-game-assistant': {
    title: 'Translucent Board Game Assistance System', year: '2024', tags: ['uiux', 'electronics', 'games'],
    line: 'A translucent table that follows your hand and shows the rules in light, under the pieces.',
    cut: 'cover-tabletop', cover: { img: 'tabletop-1' },
    alt: 'A hand lifts a miniature from a glowing cyan pattern on a translucent table',
    role: 'Solo: concept, research, interaction, prototype', status: 'Proof of concept',
    heroCap: 'Light under the surface shows where a piece can go.',
    parts: [
      { h: 'Research', p: ['Before designing anything, I looked for what gets in the way of playing. I interviewed three people who know board games well, collected about 47 survey answers, and went to a board game store with friends to play Scythe.', '<span class="time"><span style="flex:27"><b>27</b>min set-up</span><span style="flex:45"><b>45</b>min learning the rules</span><span style="flex:136"><b>136</b>min playing</span></span>', 'Of the people who answered, 44 had disagreed with another player about the rules, and 31 needed more than half an hour to understand a game. Still, 42 found complex rules reasonable. In the store, players took too many or too few resources and made mistakes when moving, and the game still drew them in.'] },
      { h: 'Design opportunities', p: ['Four things could be better: the visual expression, the cost of learning the rules, the amount of calculation players carry, and guidance that is not intuitive enough.', 'Strategy video games are just as complex, but their players do not feel lost. The computer stores and calculates, and highlights on the map show what is possible.'] },
      { h: 'Concept', layout: 'two', p: ['Perhaps a board game can borrow that. The computer keeps the data, and the board stays physical. That left two questions: how do the player’s actions get into the computer, and how does the answer come back to the board?', 'For the input, a camera and computer vision. For the output, light under the map, an idea from the Magnavox Odyssey, which laid a printed map over a lit TV screen.'], figs: [{ diagram: 'question', cap: 'The two open questions. I drew all the pixel art myself.', alt: 'A board game sends an input to a computer, and the computer sends an output back' }, { diagram: 'answer', cap: 'The answer: a camera above, light below the map.', alt: 'A camera sends the map to the computer, and the computer sends light to the board under the map' }] },
      { h: 'Gestures', p: ['I went through videos of people playing board games to see what their hands do. Three gestures came up most: pointing, reaching to select, and grasping. These became the ways to control the table.'], figs: [{ diagram: 'hands', alt: 'Three pixel art hands: pointing, open to pick up, and pinching' }] },
      { h: 'Prototype', p: ['Time and cost were limited, so the prototype runs a simple demo that tests the interaction. It does not run a complete game.', 'The table itself is simple: aluminium and a light board. The work went into its connection with the computer. Light from the LED board passes through the translucent board and appears around the pieces.', 'The system runs in real time. A webcam and an AI camera collect the positions of the pieces and the gestures of the hand and send them to the computer. The computer works out what they mean, and the LED board shows the result, which helps the players and makes the game more visual.'], figs: [{ diagram: 'system', cap: 'The whole system: the table, and what the computer does with each picture.', alt: 'Exploded drawing of the table beside the programs. The camera sends pictures to OpenCV, Unity and the USB driver in the computer, then the Arduino lights the LED board' }] },
      { layout: 'two', figs: [{ img: 'assist-wiring', cap: 'The back of the light board.', alt: 'Aluminium frame with an Arduino and bundles of LED wires on a brown board' }, { img: 'assist-workshop', cap: 'The finished table in my workspace.', alt: 'A white table with a camera arm above it in a sunlit room full of tools' }] },
      { h: 'How one frame of light is made', p: ['The system repeats one loop, like a video game: look, calculate, draw. To test it, I set up one attack. An apple and a pair of scissors stood in for the two sides, because I had not trained a model to recognise game pieces.'] },
      { h: '1. Detection', layout: 'two', p: ['I used the OpenCV for Unity plugin with two of its models. YOLOX finds objects and draws a box around each one. MediaPipe finds the joints of the hand, which gives its position and its gesture.', 'Both results are in camera pixels. A small function turns them into squares on the board, so the rest of the program never has to think about the camera.'], figs: [{ img: 'assist-detect', cap: 'Objects: each box has a name and a confidence.', alt: 'Camera view of the table with boxes around scissors, an apple and a hand' }, { img: 'assist-hand', cap: 'The hand: joints and gesture.', alt: 'Camera view of a hand with its joints drawn as red dots and white lines' }, { code: 'int CoordinateTransformationX(float centerx)\n{\n  return (int)Math.Round(\n    centerx / screenPixelwidth\n    * lightboardwidth / Magnification, 0);\n}', wide: true, cap: 'From camera pixels to a square on the board.', alt: 'C# code that converts a pixel position to a board square' }] },
      { h: '2. Calculation', p: ['Unity holds a copy of the board. A pointer floats above it and follows the hand. When the hand makes the select gesture, the pointer sends a ray straight down, and the piece it hits is selected.', 'Selecting a second piece starts an attack: that piece loses one health point, and a bolt of lightning runs between the two. The bolt passes through random points, joined with Bresenham’s line algorithm, so its shape changes from one attack to the next.', 'There are two grids. The rules run on a coarse one, and every square of it covers two by two lights. This keeps the rules simple while the light can still draw finer shapes, and the same lights can fit maps with square or hexagonal tiles.'], figs: [{ diagram: 'grids', cap: 'The two grids. The orange piece attacks the black one.', alt: 'A coarse grid with two pieces above a finer grid where a bolt of orange lights runs between them' }, { code: 'if (input.gesture == 1)\n{\n  previousSelectedChess = selectedChess;\n  HandleUnitSelection();   // ray from the pointer, straight down\n  if (selectedChess != previousSelectedChess)\n  {\n    LED_Visual.LightingTrigger(previousSelectedChess.position, selectedChess.position);\n    selectedChess.health = selectedChess.health - 1;\n  }\n}', cap: 'Selecting a second piece starts the attack.', alt: 'C# code that selects a piece and triggers the lightning' }] },
      { h: '3. Sending the light', p: ['The LED board has 48 × 32 lights, 1,536 in total. Unity keeps one number for each, a colour packed into 16 bits (RGB565), and sends them as one line of text over USB, separated by commas.'], figs: [{ diagram: 'values', cap: 'Part of the line. 13973 is a turquoise, 0 is off.', alt: 'Seven lights in a row with their numbers and colour values' }] },
      { h: '4. Display', layout: 'two', p: ['The Arduino reads the text one character at a time. At each comma it turns what it has collected into a number and stores it for the next light. When the line is complete, it writes all the colours to the WS2812 LEDs at once.', 'The full loop worked: the apple and the scissors were found, and lightning joined them. It also showed a new problem. The light changed how the apple looked, and its recognition became unstable.'], figs: [{ code: 'while (Serial.available() > 0) {\n  char cam = char(Serial.read());\n  delay(5);\n  if (cam == \',\') {\n    strdata[i] = comdata;\n    colordata[i] = strdata[i].toInt();\n    comdata = "";\n    i++;\n  } else {\n    comdata = comdata + cam;\n  }\n  flag = 1;\n}', cap: 'The Arduino splits the text into colours.', alt: 'Arduino code that reads colour values from the serial port' }, { img: 'assist-result', cap: 'Lightning between the apple and the scissors. By now the software takes the apple for a sports ball.', alt: 'Camera view with boxes around scissors and an apple, joined by a bolt of blue light' }] },
      { h: 'Demonstration', layout: 'two', p: ['These are the lights I designed for a turn. Because the table cannot recognise real game pieces yet, I triggered the effects directly for these pictures.'], figs: [{ img: 'tabletop-pointer', cap: 'A pointer that follows the hand.', alt: 'A hand above a white table with a glowing white ring below it' }, { img: 'assist-map', cap: 'Move range, on the map that comes with the game.', alt: 'Blue light outlines a tile of a printed game map with two grey miniatures' }, { img: 'tabletop-2', cap: 'Attack: who attacks whom.', alt: 'Miniatures facing each other with a red beam of light between them' }, { img: 'assist-health', cap: 'Health of each piece.', alt: 'Blue miniatures with green light under their bases' }, { img: 'tabletop-grab', cap: 'A piece is picked up.', alt: 'A hand lifts a piece above five glowing orange squares' }, { img: 'assist-lightning', cap: 'A lightning spell.', alt: 'A bolt of violet light runs from a many-eyed monster to a small wizard' }] },
      { h: 'Continue development', p: ['This only briefly validated the concept. I wrote down three directions: a larger surface with denser lights, a whole game with trained piece recognition, and controls that fit real rules.', 'It also led to a new table that moves the pieces itself: <a href="#tabletop-os">Tabletop OS</a>.'] },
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

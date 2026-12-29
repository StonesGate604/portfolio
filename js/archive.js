/* The Archive: projects and other works in one list. Posters and illustrations are in js/gallery.js. The formal projects come from js/projects.js and link to their own pages;
   the other works are below and have a page each at #archive/<id>.
   cut    cover: the original picture with its background (Kevin, 2026-12-28); only CAD drawings, logos and plain line work stay without one
   type   what it is, in a few words; kinds decide the filter: object | code | installation
          One entry is one work. A kind of work is a filter, never an entry.
   figs   the real photos, videos and screenshots, in order
          { img } or { video, img }, with cap and alt ;
          { run, img } runs in the page: a name in play/, or the address of another page. ask: 'sound' | 'camera' | 'start' waits for a click;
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
  'vr-rehab': { type: 'VR rehabilitation system', kinds: ['object', 'code'] },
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
    look: 'vfc tap wk', parts: [
      { h: 'Tilt it', layout: 'plan', p: ['<strong>The sky decides how much is in the beaker, gravity decides how it moves.</strong> This is a version for the page, with the same 16 × 16 lights and the same rule from rain to lights. Drag the beaker, or change the rain.'], figs: [{ run: 'rain', img: 'still-rain', at: 'm8 as', shape: [8, 5], alt: 'A beaker of lights that you can tilt' }] },
      { h: 'The object', layout: 'plan', p: ['A 3D-printed beaker of translucent PETG, frosted so the lights blur. More rain in the forecast for New York means more lights. A glance is enough to know whether to take an umbrella.'], figs: [{ video: 'play-rain', img: 'play-rain', at: 'm6 as', cap: 'Tilt test with an earlier version of the code.', alt: 'A hand tilts a flat translucent beaker and the lights inside flow to one corner' }, { img: 'rain-low', at: 'l4 sq', cap: 'A little rain.', alt: 'The lower third of the lights is on' }, { img: 'rain-high', at: 'r4 sq', cap: 'A lot of rain.', alt: 'Almost all lights are on' }] },
      { h: 'First a real glass', layout: 'plan', p: ['The first idea was a round beaker with a cube of lights inside. A motion sensor would tell which way is down, and the lights would switch on and off like water.'], figs: [{ img: 'rain-sketch-1', at: 'l4 sq ink', cap: 'Lights fill up from the bottom.', alt: 'Sketch of a round beaker with notes on LEDs and a motion sensor' }, { img: 'rain-sketch-2', at: 'r4 sq ink', cap: 'Tilted, the water stays level.', alt: 'Sketch of a tilted beaker with blue water' }] },
      { h: 'An impossible mission', layout: 'plan', p: ['I soldered a cube of 64 lights from a kit. Then I tried to run it from an Arduino, and saw the problem. <strong>Every layer needs 8 pins, four layers need 32,</strong> more than the board has. Extra chips would solve that, but the wiring and the case would become very complicated.'], figs: [{ img: 'rain-cube', at: 'l4 sq', cap: 'The cube.', alt: 'A wire cube of small LEDs on a black board' }, { img: 'rain-cube-2', at: 'r4 sq', cap: 'Replacing its controller with an Arduino.', alt: 'The cube upside down next to an Arduino and pliers' }] },
      { h: 'A flat glass', layout: 'plan', p: ['<strong>So the glass became flat.</strong> One panel of 256 lights keeps the water and the tilting, and needs a single data wire. The case keeps the outline of a beaker, with the spout in the corner.'], figs: [{ img: 'rain-cad', at: 'l4 sq', cap: 'The case in CAD.', alt: 'CAD drawing of a flat beaker with a slot in the back' }, { img: 'rain-back', at: 'r4 sq', cap: 'The back, with the Arduino.', alt: 'Back of the white case with an Arduino and wires' }] },
      { h: 'Sand or water', layout: 'plan', p: ['The lights follow a library by Adafruit that moves grains by gravity. They look a little more like sand than water. I also wrote a version that calculates the surface of the water and fills everything below it, but it still has a visible error, so the grains stayed.'], figs: [{ at: 'm8', alt: 'Code of the lights', folds: [{ h: 'Tilt moves the grains', t: 'Arduino', code: `// 256 lights in one long line that runs in a zigzag
int XY(int x, int y) {
  if (y % 2 == 0) return y * MATRIX_W + x;
  else return y * MATRIX_W + (MATRIX_W - 1 - x);
}

void loop() {
  // …ask for new rain every ten minutes

  float ax, ay;
  if (IMU.accelerationAvailable()) {
    float az;
    IMU.readAcceleration(ax, ay, az);
    int16_t pdX = (int16_t)(-ay * 8000);
    int16_t pdY = (int16_t)(-ax * 8000);
    dust->iterate(pdX, pdY, 0);   // every grain moves one step
  }

  FastLED.clear();
  dimension_t x, y;
  for (int i = 0; i < currentGrains; i++) {
    dust->getPosition(i, &x, &y);
    leds[XY(x, y)] = CRGB(255, 255, 255);
  }
  FastLED.show();
}` }, { h: 'The other version: find the surface of the water', t: 'Arduino, not used', code: `// How many lights are below a sloping line?
int countWaterCells(float s, float b) {
  int count = 0;
  for (int y = 0; y < MATRIX_H; y++)
    for (int x = 0; x < MATRIX_W; x++)
      if ((float)y > s * x + b) count++;
  return count;
}

// Move the line until the amount of water is right again
float findIntercept(float s) {
  float lo = -MATRIX_H, hi = MATRIX_H * 2.0;
  for (int i = 0; i < 20; i++) {
    float mid = (lo + hi) * 0.5;
    if (countWaterCells(s, mid) > WATER_COUNT) lo = mid;
    else hi = mid;
  }
  return (lo + hi) * 0.5;
}

void readIMU() {
  float ax, ay, az;
  if (!IMU.accelerationAvailable()) return;
  IMU.readAcceleration(ax, ay, az);

  float targetSlope = ay * 8.0;
  slope += (targetSlope - slope) * 0.15;   // the water lags behind
  intercept = findIntercept(slope);
}` }] }] },
      { h: 'From the sky to the glass', layout: 'plan', p: ['The weather service sends more data than the Arduino’s 32 KB of memory can hold. <strong>A small server in between reads it and passes on a single number.</strong> The scale ends at 50 mm. A battery was planned too, but it could not deliver enough current for the panel.'], figs: [{ at: 'm8', steps: [{ h: 'Forecast', t: 'weather.gov, for Manhattan.' }, { h: 'Server', t: 'Keeps only the rain, in millimetres.' }, { h: 'Arduino', t: 'Asks for the number every ten minutes.' }, { h: 'Lights', t: '32 to 120 of them, from no rain to 50 mm.' }], alt: 'From the forecast to the lights, in four steps' }, { at: 'm8', alt: 'Code from the forecast to the lights', folds: [{ h: 'Keep one number from the forecast', t: 'Server, JavaScript', code: `const NWS_URL = 'https://api.weather.gov/gridpoints/OKX/33,36';   // Manhattan

async function fetchPrecipitation() {
  // …answer from the cache if it is younger than 10 minutes

  const json = await resp.json();
  const precip = json.properties.quantitativePrecipitation;
  // …no data means no rain

  const values = precip.values.slice(0, 8);
  const current = values[0].value !== null ? values[0].value : 0;
  // …
}

// Just the number, the Arduino reads it with toFloat()
app.get('/rain/text', async (req, res) => {
  try {
    const data = await fetchPrecipitation();
    res.type('text/plain').send(String(data.mm));
  } catch (err) {
    res.status(500).type('text/plain').send('-1');
  }
});` }, { h: 'Turn millimetres into lights', t: 'Arduino', code: `#define MIN_GRAINS 32
#define MAX_GRAINS 120

void fetchRainfall() {
  // …connect to the WiFi if needed
  http.get("/rain/text");
  int status = http.responseStatusCode();
  if (status == 200) {
    String body = http.responseBody();
    body.trim();
    rainfallMM = body.toFloat();

    float ratio = rainfallMM / 50.0f;   // 50 mm fills the glass
    if (ratio > 1.0f) ratio = 1.0f;
    int newGrains = MIN_GRAINS + (int)(ratio * (float)(MAX_GRAINS - MIN_GRAINS));

    if (newGrains != currentGrains) {
      createDust(newGrains);
    }
  }
}` }] }] },
    ],
  },
  mask: {
    title: 'Mask in a Frame', year: '2025', type: 'Interactive installation', kinds: ['installation'], cut: 'play-mask', course: 'Physical Computing, NYU ITP',
    text: 'Stand close for a few seconds and a mask pushes out through the cut paper, lit from behind.',
    facts: [['With', 'Lingwu Li'], ['Made with', 'Arduino, distance sensor, linear actuator']],
    links: [blog('Midterm-Project-Week-6-2840213a130b801ebd6fd7080769f21d')],
    look: 'vfc tap wk', parts: [
      { h: 'Stand still for a moment', layout: 'plan', p: ['A black panel in a frame. Come close and stay for a few seconds, and <strong>a lit mask pushes out through the paper.</strong>'], figs: [{ video: 'play-mask', img: 'play-mask', at: 'm8 as', alt: 'A white mask pushes out of a black paper panel with red paper details' }] },
      { h: 'From a box to a picture', layout: 'plan', p: ['At first the mask was to stand in a box behind cloth. While building it we thought again about the mask and its frame. A famous shot from Alien gave us the direction: <strong>not something behind a curtain, but something that breaks out of a picture.</strong>'], figs: [{ img: 'mask-sketch', at: 'l4 ink', cap: 'First idea: a mask behind thin cloth.', alt: 'Sketch of a mask on a push rod in a cabinet behind cloth' }, { img: 'mask-vision', at: 'r4 ink', cap: 'Later idea: out of the picture.', alt: 'Sketch of a mask tearing through a dark frame with red flesh around it' }] },
      { h: 'Paper that opens by itself', layout: 'plan', p: ['The red parts are folded behind the black card. When the mask comes forward it pulls them through the gap, and they spread open around it.'], figs: [{ img: 'mask-fold', at: 'm6 as ink', cap: 'Folded and open, seen from above.', alt: 'Two sketches of a fold with arrows, closed and open' }] },
      { h: 'How it notices you', layout: 'plan', p: ['An ultrasonic sensor measures the distance all the time. <strong>Someone has to stay, not just walk past,</strong> before the Arduino starts.'], figs: [{ at: 'm8', steps: [{ h: 'Close enough', t: 'The distance falls below a set value and a timer starts.' }, { h: 'Long enough', t: 'The person is still there after a short while.' }, { h: 'Out', t: 'The light goes on, the actuator pushes the mask forward.' }, { h: 'Back', t: 'After a moment it pulls back and waits for the next person.' }], alt: 'The sequence, in four steps' }, { img: 'mask-schema', at: 'm8 as ink', cap: 'The wiring, drawn before the change to a picture frame.', alt: 'Schematic with mask, light board, linear actuator, motor driver and Arduino' }] },
      { h: 'Printed arms, cut paper', layout: 'plan', p: ['3D-printed arms hold the mask on the actuator, with the lights behind it. An aluminium frame carries the black card and hides the mechanism. At the end we printed one more support between actuator and frame, so that the distance stays the same and the paper opens as planned.'], figs: [{ img: 'mask-prints', at: 'l4', cap: 'Printed arms and holders.', alt: 'White 3D-printed Y-shaped arms on a cutting mat' }, { img: 'mask-stand', at: 'r4', cap: 'The mask on its actuator.', alt: 'A mask on a linear actuator with wires around it' }, { img: 'mask-paper', at: 'l4', cap: 'The black card.', alt: 'Black card on a green cutting mat' }, { img: 'mask-frame', at: 'r4', cap: 'First fit in the frame.', alt: 'The mask looks out of torn black card in a frame' }] },
      { h: 'It scared people, then it broke', layout: 'plan', p: ['We tried it with our classmates on the floor, and some of them really got a fright. On the way to the classroom we dropped it. Wires had been pulled out, and the sensor burnt while we were repairing it, so we could not show it working in class.', '<strong>What I took from it: solder the wires, fix every part to the board, and use a sensor you can rely on.</strong>'] },
    ],
  },
  sword: {
    title: 'Infrared Sword', year: '2026', type: 'Game controller', kinds: ['object'], cut: 'play-sword', course: 'New Arcade, NYU ITP',
    text: 'A model sword, cut short and fitted with infrared lights so a webcam can follow it. It became the controller for a fruit-slicing game.',
    facts: [['Made with', 'Unity, OpenCV, 3D-printed mounts']],
    links: [blog('New-Arcade-Midterm-Collection-3420213a130b800f892ec85fa2e3b028')],
    look: 'vfc tap wk', parts: [
      { h: 'Out of the screen', layout: 'plan', p: ['Infinity Blade set the standard for sword fights on a phone, but it stays on a flat screen. <strong>I wanted to bring the swing back into real space:</strong> hold a real sword, and see its movement in the game.'], figs: [{ img: 'sword-done', at: 'l4 tall', cap: 'The finished controller.', alt: 'A hand holds a short black sword with red wires at the guard' }, { img: 'sword-wire', at: 'r4 tall', cap: 'Lights at the ends of the guard, one at the tip.', alt: 'Close view of the guard with wires and a small board' }] },
      { h: 'A camera that sees only light', layout: 'plan', p: ['I took the infrared filter out of a webcam and put the opposite one in: it blocks visible light and lets infrared through. <strong>The room turns black, and only the lights on the sword remain.</strong>'], figs: [{ img: 'sword-filter', at: 'l4', cap: 'Changing the filter.', alt: 'An open camera lens next to small black filters' }, { img: 'sword-dot', at: 'r4', cap: 'What the camera sees: one infrared light.', alt: 'A single white dot on black' }] },
      { h: 'Half a sword', layout: 'plan', p: ['Making a sword from scratch would take too long, so I changed a model sword. It turned out too long to swing next to computers, and I did not want to take it on the subway. <strong>I had to cut it in half, even though it hurt.</strong>'], figs: [{ img: 'sword-whole', at: 'l4 tall', cap: 'Before.', alt: 'A hand holds a long black model sword' }, { img: 'sword-cut', at: 'r4 tall', cap: 'After.', alt: 'The sword in two halves on a wooden floor' }] },
      { h: 'Mounts for three lights', layout: 'plan', p: ['I designed mounts for the tip and the guard, with space for the wires, and printed them. The circuit has no microcontroller. I soldered it to a small board so it survives the swinging.'], figs: [{ img: 'sword-tip', at: 'l4 sq', cap: 'For the tip.', alt: 'CAD model of an oval cap with a hole on top' }, { img: 'sword-guard', at: 'r4 sq', cap: 'For the guard.', alt: 'CAD model of a clip with a round opening' }] },
      { h: 'Three lights, one triangle', layout: 'plan', p: ['Three points on a flat picture should give back a rotation in space. <strong>My idea: the lights form a triangle with two equal sides, and the way it is squeezed tells how the sword is turned.</strong> I recorded the triangle once from the front and compared every new picture with it.', 'It worked only in part. When the sword flips, the camera loses it, and afterwards it cannot tell which side is the base. The sword drifted off.'], figs: [{ img: 'sword-tri', at: 'l4 sq ink', cap: 'The triangle on the sword.', alt: 'A sword with a green, blue and red triangle drawn on it' }, { img: 'sword-axes', at: 'r4 sq ink', cap: 'Each change of the triangle stands for one axis.', alt: 'Hand-drawn notes on a turned triangle: X, Y and Z axis' }] },
      { h: 'One light, one ray', layout: 'plan', p: ['So I made it simpler. Only the light at the tip stays. The camera gives its place in the picture, and <strong>the game shoots a ray from its own camera through that point.</strong>', 'Without rotation there is no parrying, so the sword fight became a game of slicing fruit.'], figs: [{ img: 'sword-ray', at: 'l4 ink', cap: 'A ray through one point.', alt: 'A red line passes through a small grey screen towards a board' }, { img: 'sword-unity', at: 'r4', cap: 'The same in Unity.', alt: 'Unity scene with a wooden board and an apple' }] },
      { h: 'From camera to score', layout: 'plan', p: ['<strong>The camera never touches the rules of the game.</strong> It moves the sword, the sword hits a fruit, and the fruit changes the score. That keeps the input and the game apart.'], figs: [{ at: 'm8', steps: [{ h: 'Find the light', t: 'OpenCV looks for the bright spot in every picture.' }, { h: 'Move the sword', t: 'The spot sets the position of the sword in the scene.' }, { h: 'Is it a slash?', t: 'Only a movement that is fast enough counts.' }, { h: 'Slice', t: 'The fruit splits, with sound, and the score goes up.' }], alt: 'From the camera to the score, in four steps' }] },
    ],
  },
  arm: {
    title: 'Robot Arm', year: '2026', type: 'Robot arm', kinds: ['object'], cut: 'play-arm-2', course: 'OK Robot, NYU ITP',
    text: 'A human-shaped arm that starts to move when its camera sees a face. I modelled the shell, built it and wrote the code.',
    facts: [['With', 'Shentong (idea)'], ['Made with', 'Two ESP32 boards, LeRobot joints, hand model from the web']],
    links: [blog('Week-6-7-Final-Assignment-3200213a130b80a2a439e169323f5680')],
    look: 'vfc tap wk', parts: [
      { h: 'It moves when it sees you', layout: 'plan', p: ['A camera waits for a face. <strong>When it sees one, a human-shaped arm starts to move by itself.</strong>', 'The idea came from my partner Shentong. I modelled it, built it and wrote the code.'], figs: [{ img: 'arm-shell', at: 'l4 tall', cap: 'The arm with its shell.', alt: 'A 3D-printed arm with a realistic hand on a table' }, { img: 'arm-built', at: 'r4 tall', cap: 'The skeleton, before the shell.', alt: 'A robot arm of printed links and black motors on a blue base' }] },
      { h: 'The first small version', layout: 'plan', p: ['Shentong built a first prototype with small SG90 servos, to keep the whole thing as small as possible. It could move, but without face detection.', 'I did not think such small motors could carry a full arm, and we argued about it. <strong>We went for a larger arm with serial servos and the joints of the open LeRobot kit.</strong>'], figs: [{ img: 'arm-proto', at: 'm6', cap: 'The first prototype, by Shentong.', alt: 'A small arm of blue servos and a doll-sized hand on a desk' }] },
      { h: 'One board sees, one board moves', layout: 'plan', p: ['The arm should work without a computer, so the camera board has to find the face itself. The maker’s example for this had been removed, and its new AI platform does not give you the code, only the result: face, or no face. That board also could not talk to our servos.', '<strong>So I split the work between two boards.</strong> Every servo has a number of its own. Once started, the movement runs for about five seconds and cannot be triggered again until it ends.'], figs: [{ at: 'm8', steps: [{ h: 'Camera board', t: 'ESP32 S3 Sense. Looks for a face.' }, { h: 'One signal', t: 'Face found: one pin goes high.' }, { h: 'Motion board', t: 'ESP32 C3. Starts the movement I wrote.' }, { h: 'Servos', t: 'A driver passes it on to each servo by its number.' }], alt: 'From a face to a movement, in four steps' }] },
      { h: 'Shape first, bones second', layout: 'plan', p: ['I sculpted a real arm in Fusion 360 and cut it at the elbow to make room for the motor. <strong>The space inside the shell then set the size of the skeleton.</strong> For the joints I used the LeRobot files and changed them to fit.', 'Last came ribs and screw holes on the inside. The hand is a model from the web.'], figs: [{ img: 'arm-shape', at: 'm8 as', cap: 'The shape of a real arm, cut at the elbow.', alt: 'Two orange shell parts in CAD' }, { img: 'arm-bones', at: 'm8 as', cap: 'The skeleton inside.', alt: 'Grey skeleton of an arm in CAD' }, { img: 'arm-inside', at: 'm8 as', cap: 'Skeleton, half shell and hand together.', alt: 'Render of a skeleton with half of its skin-coloured shell' }] },
      { h: 'Printed strong inside, light outside', layout: 'plan', p: ['Everything is 3D printed. The skeleton has a denser filling and thicker walls to take the load, the shell a lighter filling to save weight. After a few failed prints the pink material ran out, <strong>so one part of the shell is white.</strong>', 'It was a rushed project, but it gave me the whole chain from recognition to control to mechanics. Next I would like to build a desktop arm of my own.'] },
    ],
  },
  crank: {
    title: 'Paper Crank', year: '2026', type: 'Paper mechanism', kinds: ['object'], cut: 'play-crank', course: 'Automatons, NYU ITP',
    text: 'A cardboard crank and slider that pulls folded paper open and pushes it shut again. A first test for an automaton.',
    facts: [['Made with', 'Cardboard and paper']],
    links: [blog('Assignment-2-Cardboard-Mechanism-Prototype-c9e0213a130b8272a2a401967852e69a')],
    look: 'vfc tap wk', parts: [
      { h: 'A paper spring', layout: 'plan', p: ['Turn the crank, and a strip of folded paper opens and closes. <strong>The crank always does the same. The paper never quite does,</strong> and that is what makes it interesting.'], figs: [{ video: 'play-crank', img: 'play-crank', at: 'm8 as', alt: 'Hands turn a cardboard crank and a strip of folded paper opens and closes' }] },
      { h: 'From a drawing to cardboard', layout: 'plan', p: ['I built it large and in corrugated cardboard: quick to cut, easy to change, and stiff enough to show the movement.'], figs: [{ img: 'crank-sketch', at: 'm6', cap: 'Crank, slider and paper spring.', alt: 'Pencil sketch of a crank, a slider and folded paper' }, { img: 'crank-shut', at: 'l4', cap: 'Closed.', alt: 'Cardboard mechanism with the paper pushed together' }, { img: 'crank-open', at: 'r4', cap: 'Open.', alt: 'Cardboard mechanism with the paper pulled apart' }] },
      { h: 'What the test showed', layout: 'plan', p: ['It pulls the paper open and pushes it shut again and again. The movement is not perfectly straight: the cardboard bends a little, and friction sometimes twists the slider.', '<strong>I now think of a mechanism less as the one right solution, and more as a relationship between motion, material and form.</strong>'] },
    ],
  },
  switch: {
    title: 'Pull Switch', year: '2026', type: 'Wearable light switch', kinds: ['object'], cut: 'play-switch', course: 'Connected Devices, NYU ITP',
    text: 'A wristband that turns a lamp on or off when you pull at the air, as if a cord were hanging there.',
    facts: [['Made with', 'Arduino with a motion sensor, smart lamp']],
    look: 'vfc tap wk', parts: [
      { h: 'Pull a cord that is not there', layout: 'plan', p: ['<strong>Pull your hand down in the air, and the lamp goes on.</strong> Pull again and it goes off, as if a cord were hanging there.'], figs: [{ img: 'play-switch', at: 'm6', alt: 'An Arduino board in a white 3D-printed case on a grey woven wristband' }] },
      { h: 'The full idea', layout: 'plan', p: ['I had this in mind for weeks: look at a lamp to choose it, then move your hand to control it. Choosing by looking would need an infrared light on a pair of glasses, or better an eye tracker. <strong>For this version I built only the second half, the gesture.</strong>'], figs: [{ img: 'play-switch-2', at: 'm6 as', cap: 'Looking and pulling. This part is only a sketch.', alt: 'Sketch of a person looking at a lamp and pulling with one hand' }] },
      { h: 'One movement, one command', layout: 'plan', p: ['The board on the wrist feels acceleration. A short, strong pull counts, everything softer is ignored. After each pull it waits one and a half seconds, so that one movement never switches twice. Then it sends the command to the lamp over the local network.'], figs: [{ img: 'switch-case', at: 'm6 as', cap: 'The case, with loops for the strap.', alt: 'CAD model of an open case with four loops' }] },
      { h: 'One centre in between', layout: 'plan', p: ['For more than one lamp I would put a hub in the middle. <strong>The wrist reports only movements, the hub decides what they mean,</strong> for whichever object is selected at that moment.'], figs: [{ at: 'm8', steps: [{ h: 'User', t: 'The wristband sends the movement.' }, { h: 'Hub', t: 'It knows what is selected and turns the movement into a command.' }, { h: 'Furniture', t: 'The selected object carries it out.' }], alt: 'The network idea, in three steps' }] },
    ],
  },
  bin: {
    title: 'Battery Bin', year: '2026', type: 'Talking bin', kinds: ['object'], cut: 'cover-bin', course: 'OK Robot, NYU ITP',
    text: 'A bin that looks at what you throw in and answers out loud. It tells batteries from other waste, because batteries should not go in the general bin.',
    facts: [['With', 'Shentong'], ['Made with', 'Arduino, webcam, Teachable Machine, p5.js, 3D print'], ['Status', 'Recognition works. The part that throws waste back out was dropped.']],
    links: [blog('Week-4-5-3070213a130b8074bba3d72d3beb15a8')],
    look: 'vfc tap wk', parts: [
      { h: 'A bin with an opinion', layout: 'plan', p: ['Shentong and I wanted to turn a bin into a robot with a character. <strong>You put waste into its mouth, it takes a look, and then it tells you what it thinks.</strong>'], figs: [{ video: 'arc-bin', img: 'arc-bin', at: 'l4 as', cap: 'Test with paper and a battery. The video has no sound.', alt: 'Paper and then a battery lie in the upper tray of a white bin' }] },
      { h: 'The plan: swallow or spit', layout: 'plan', p: ['In the first plan it sorted recyclables. What belongs in the bin gets swallowed. Everything else is thrown back at you.'], figs: [{ at: 'm8', steps: [{ img: 'bin-idea-1', h: 'Throw', t: 'You open the lid and throw something in.' }, { img: 'bin-idea-2', h: 'Look', t: 'The camera inside checks what it is.' }, { img: 'bin-idea-3', h: 'Swallow', t: 'Right: the tray opens, with a sound.' }, { img: 'bin-idea-4', h: 'Spit', t: 'Wrong: it flies back out, with a comment.' }], alt: 'The plan, in four steps' }] },
      { h: 'Mouth, stomach, voice', layout: 'plan', p: ['The upper half is the mouth, where the camera looks at the waste. The lower half is the stomach. Loudspeaker and electronics sit at the base, and a computer does the recognition.'], figs: [{ img: 'bin-wiring', at: 'm6 as ink', cap: 'Structure and wiring of the first plan.', alt: 'Section of the bin with camera, servos, electromagnet, Arduino and a computer' }] },
      { h: 'What we left out', layout: 'plan', p: ['We printed a frame that divides an IKEA bin into two levels and mounted camera and speaker on its rim. The electromagnet that should spit things out did not fire: at the moment of switching on it draws so much current that a normal power supply cuts off.', 'When I drew the inside in CAD, I also saw that it would block other moving parts. <strong>We took it out. It would have been the best joke of the bin, but the rest had to work reliably.</strong>'], figs: [{ img: 'bin-tray', at: 'l4', cap: 'The printed upper level.', alt: 'White bin from above with a round opening in the tray' }, { img: 'bin-cad', at: 'r4', cap: 'The mechanism in CAD, before we removed it.', alt: 'Coloured section with tray, electromagnet and support' }] },
      { h: 'Batteries, not everything', layout: 'plan', p: ['We also made the question smaller. <strong>Instead of sorting all recyclables, the bin tells batteries from other waste.</strong> The model learned three cases from our own pictures: an empty tray, a battery, and crumpled paper for everything else.', 'It is trained with Teachable Machine and runs in p5.js with ml5. Most of the time went into finding out that only an older version of ml5 works with these models.'] },
    ],
  },
  kitchen: {
    title: 'Kitchen Safety Monitor', year: '2026', type: 'Sensor and dashboard', kinds: ['object', 'code'], cut: 'arc-kitchen', course: 'Connected Devices, NYU ITP',
    text: 'A sensor by the stove that watches heat and humidity, and a web page that turns red when the kitchen gets too hot and dry.',
    facts: [['With', 'Shentong, who set up the data connection, the server and the first dashboard'], ['My part', 'I rebuilt the server and the chart on my own to learn how they work, with help from AI']],
    look: 'vfc tap wk', parts: [
      { h: 'Is the stove still on?', layout: 'plan', p: ['<strong>A small box by the stove measures temperature and humidity, and a web page shows whether everything is fine.</strong> I had wilder ideas, such as guessing what is being cooked. Shentong’s was simpler, and we went with it.'], figs: [{ img: 'arc-kitchen', at: 'm6', cap: 'The device on the stove.', alt: 'A small white box with a sensor and a red light on a stove' }] },
      { h: 'A pan tells you', layout: 'plan', p: ['My first design for the page borrows the look of a stove seen from above. <strong>You read the colour before you read the numbers.</strong>'], figs: [{ at: 'm8', steps: [{ img: 'kitchen-ui-1', h: 'Off', t: 'White, the pan is cold.' }, { img: 'kitchen-ui-2', h: 'On', t: 'A warm glow around the pan.' }, { img: 'kitchen-ui-3', h: 'Warning', t: 'The whole page turns red.' }], alt: 'Three states of the page' }] },
      { h: 'A case for a hot place', layout: 'plan', p: ['I soldered the parts to a board and designed the case. The sensor sits at the very outside, where it feels the air of the kitchen. The openings let the Arduino cool down. It was to hold with magnets, until we learned that they do not stick to the steel in Shentong’s kitchen, so the back is flat for adhesive.'], figs: [{ img: 'kitchen-board', at: 'l4', cap: 'Soldered, before the case.', alt: 'An Arduino on a black board with a sensor on a cable' }, { img: 'kitchen-case', at: 'r4 as', cap: 'The case, with the sensor at the bottom.', alt: 'Coloured CAD model of the case with slanted openings' }] },
      { h: 'Two signs, not one', layout: 'plan', p: ['Heat alone means little in a kitchen: steam is hot too. The alarm needs both at once, <strong>at least 40 °C and at most 25% humidity.</strong>', 'The device ran for five days in March 2026 and sent 4,608 readings. Both limits were passed once, during one cooking session, with a peak of 53.3 °C. Shentong did this analysis, with a script written by AI.'] },
      { h: 'Building it again to understand it', layout: 'plan', p: ['Shentong had set up the data connection and the server, and I did not really understand them. <strong>So I built that part again by myself,</strong> with help from AI. I had no device at hand, so a small program made up the readings.'], figs: [{ at: 'm8', steps: [{ h: 'Simulator', t: 'Makes up a reading every five seconds.' }, { h: 'Broker', t: 'Passes messages on, over MQTT.' }, { h: 'Server', t: 'Stores them and keeps the last fifty ready.' }, { h: 'Page', t: 'Fetches them and draws the chart.' }], alt: 'My version, in four steps' }, { img: 'arc-kitchen-2', at: 'm8 as', cap: 'The chart in my version, running on simulated data.', alt: 'Line chart of temperature and humidity' }] },
    ],
  },
  aidraw: {
    title: 'AI Drawing Studio', year: '2026', type: 'Drawing tool', kinds: ['code'], cut: 'cover-aidraw', course: 'Code Your Way, NYU ITP',
    text: 'A drawing page that records every stroke, plays the drawing back, and lets a small AI model continue it. The idea grew into <a href="#co-stroke">co-Stroke</a>.',
    facts: [['Made with', 'p5.js, SketchRNN, with help from AI']], links: [['Code on GitHub', 'https://github.com/StonesGate604/AIdrawing']],
    look: 'vfc tap wk', parts: [
      { h: 'Draw together', layout: 'plan', p: ['<strong>A drawing page that remembers every stroke and lets a small AI model continue.</strong> Choose a subject and let it draw, or draw a few lines first. The idea grew into <a href="#co-stroke">co-Stroke</a>.'], figs: [{ run: 'https://stonesgate604.github.io/AIdrawing/sketch_rnn_player.html', ask: 'start', least: 1000, img: 'arc-aidraw-2', at: 'm8 as', cap: 'Try it here.', alt: 'Dark drawing software with an empty canvas, colours and a timeline' }] },
      { h: 'A history you can walk through', layout: 'plan', p: ['The timeline used to be one slider. I replaced it with something closer to the history in CAD software: <strong>one icon for every step, with different colours for you and for the AI.</strong>'], figs: [{ img: 'aidraw-ui', at: 'm8 as', cap: 'Black is mine, purple is the AI. The timeline is at the bottom.', alt: 'Dark drawing page with a black shape and a purple cat, and a row of icons below' }, { video: 'arc-aidraw', img: 'arc-aidraw', at: 'm6 as', cap: 'One recorded drawing, played back step by step.', alt: 'A line drawing of a flower appears stroke by stroke' }] },
      { h: 'Where should the next stroke start?', layout: 'plan', p: ['The model in the page starts from a word such as “cat”. It does not look at your drawing. So I began to train one that does, <strong>from the strokes this page records.</strong> The training script was written with AI, and I then worked through it part by part to understand it.'], figs: [{ at: 'm8', steps: [{ h: 'Record', t: 'A picture and a stroke for every step.' }, { h: 'Look', t: 'The model scans the canvas for lines, edges and empty space.' }, { h: 'Guess', t: 'It answers with five numbers: where to start, and in which colour.' }, { h: 'Correct', t: 'The answer is compared with the real next stroke, again and again.' }], alt: 'The training, in four steps' }] },
      { h: 'What was missing', layout: 'plan', p: ['The first training ran, but a model that is really useful needs far more drawings than I had. At the end of the course I was adding an upload button, so that other people could give theirs.'] },
    ],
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
  poster: {
    title: 'Poster Mirror', year: '2025', type: 'Webcam sketch', kinds: ['code'], cut: 'play-poster', course: ICM,
    text: 'The webcam as a campaign poster. The sketch sorts every block of the picture by brightness and paints it in one of five colours, after the Obama “Hope” poster.',
    facts: [['Made with', 'p5.js. The dark outlines were added with ChatGPT.']], links: [ICM_BLOG, ['Open the sketch', p5('kCL5lFSm3')]],
    figs: [{ run: 'poster', img: 'play-poster', ask: 'camera', cap: 'Runs with your own camera. The picture stays on your device; the slider changes the size of the blocks.', alt: 'A webcam portrait with a peace sign in navy, blue, red, pink and cream' }],
  },
  window: {
    title: 'Foggy Window', year: '2025', type: 'Webcam sketch', kinds: ['code'], cut: 'play-window', course: ICM,
    text: 'The camera image fogs up like a car window on a rainy day. Wipe it clear with a finger.',
    facts: [['Made with', 'p5.js, ml5 hand tracking']],
    links: [ICM_BLOG],
    figs: [{ run: 'window', img: 'play-window', ask: 'camera', shape: [4, 3], cap: 'Runs with your own camera, and the picture stays on your device. Wipe with your index finger in front of the camera, or with the mouse held down.', alt: 'A blurred webcam portrait with clear marks where a finger wiped the fog away' }],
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
    look: 'vfc tap wk', parts: [
      { h: 'A machine, not a product', layout: 'plan', p: ['In this assignment we did not have to make a product. <strong>We had to build a machine that makes one,</strong> from simple, low-tech tools around us.', 'Each machine should turn out standard products and show how it makes them in the final presentation. Ours takes a block of foam, and you watch the pattern appear.'], figs: [{ img: 'vase-out-2', at: 'l4 tall', cap: 'Vases made by the machine.', alt: 'Three foam vases with red, orange and green grooves, holding flowers' }, { img: 'vase-drawing', at: 'r4 tall ink', cap: 'The whole machine.', alt: 'Drawing of a wooden frame with a scissor lift, a turntable, grinders and a crank' }] },
      { h: 'Small errors make the texture', layout: 'plan', p: ['We started from Cutting Edge by Martijn Rigters, who used to teach in our department. A large machine with a hot wire captures the movement of the maker and turns it straight into the shape of a sofa.', 'When we copied the method, we noticed something else. <strong>The small errors of an unsteady cut leave a flowing texture,</strong> and that texture is beautiful in its own right.'], figs: [{ img: 'vase-stable', at: 'l4 tall', cap: 'A steady cut.', alt: 'Foam with a flat, smooth cut' }, { img: 'vase-unstable', at: 'r4 tall', cap: 'An unsteady cut.', alt: 'Foam with a wavy cut, its edge marked in red' }] },
      { h: 'Which foam', layout: 'plan', p: ['We then tried other cutting tools on foams of different types and densities, to find a texture of our own. <strong>The final choice was high-density EPS.</strong>'], figs: [{ img: 'vase-foam-1', at: 'q1 tall', cap: 'Low density', alt: 'Foam with two soft grooves' }, { img: 'vase-foam-2', at: 'q2 tall', alt: 'Coarse foam with one deep groove' }, { img: 'vase-foam-3', at: 'q3 tall', alt: 'Fine foam with a thin groove' }, { img: 'vase-foam-4', at: 'q4 tall', cap: 'High density', alt: 'Dense foam with a rough hollow' }] },
      { h: 'The tools stay still, the foam moves', layout: 'plan', p: ['<strong>The electric grinders are fixed in place. The foam turns and rises between them,</strong> so they cut unsteady lines into it.', 'An electric turntable does the turning. A crank on the base raises the scissor lift under it.'], figs: [{ diagram: 'vase-idea', at: 'm6', alt: 'Two fixed grinders above a block of foam that turns and rises' }] },
      { h: 'Building it by hand', layout: 'plan', p: ['The frame, the lift and the clamps for the grinders are sawn, drilled and filed from wooden boards.'], figs: [{ img: 'vase-make-1', at: 'l4', cap: 'The arms of the scissor lift.', alt: 'Crossed wooden arms joined with bolts' }, { img: 'vase-make-2', at: 'r4', cap: 'Drilling the joints.', alt: 'Hands drill a hole into a wooden arm' }, { img: 'vase-make-3', at: 'l4', cap: 'Sawing the base.', alt: 'A blue jigsaw cuts along a pencil line' }, { img: 'vase-make-4', at: 'r4', cap: 'Making a frame.', alt: 'Hands work on a wooden frame held by a clamp' }] },
      { h: 'Testing', layout: 'plan', p: ['We ran round and square blocks of different foams through the machine. No two came out the same.'], figs: [{ img: 'vase-test-1', at: 'l4', cap: 'Tests in white foam.', alt: 'A group of white foam blocks with grooves' }, { img: 'vase-test-2', at: 'r4', cap: 'Smaller tests.', alt: 'Two blue and one white foam cylinders with grooves' }] },
      { h: 'The finished machine', layout: 'plan', p: ['The turntable sits on the lift, the grinders above it, and the crank at the front.'], figs: [{ img: 'vase-machine-1', at: 'l4 tall', alt: 'Front view of the wooden machine on black' }, { img: 'vase-machine-2', at: 'r4 tall', alt: 'The machine seen from the side' }] },
      { h: 'The vases', layout: 'plan', p: ['<strong>One machine, one process, and every vase is different.</strong>', 'Years later I noted an idea for a next version: let the data of a city drive the machine, so that a vase becomes a record of what the city was like that day. It is not built.'], figs: [{ img: 'vase-out-5', at: 'm8', alt: 'Foam vases with orange, blue, purple, green and red grooves on black' }, { img: 'vase-out-4', at: 'l4 tall', alt: 'Vases full of flowers' }, { img: 'vase-out-6', at: 'r4 tall', alt: 'Close view of the vases with a rose and a sunflower' }, { img: 'vase-out-1', at: 'l4 tall', alt: 'Five vases, some lying on their side' }, { img: 'vase-out-3', at: 'r4 tall', alt: 'Three vases in the sun' }] },
    ],
  },
  bag: {
    title: 'Deconstruction and Reorganisation', year: '2023', type: 'Textile system', kinds: ['object'], cut: 'cover-bag', course: 'Industrial Design, XJTLU',
    text: 'Cutting clothes leaves scraps that factories throw away. Here they become small pieces that lock together, as a bag or as a pattern on a jacket.',
    facts: [['Status', 'Material tests and renders']],
    look: 'vfc tap wk', parts: [
      { h: 'Scraps become the feature', layout: 'plan', p: ['Cutting garments leaves scraps. <strong>This project turns them into small pieces that weave into a new surface,</strong> to decorate clothes and add value for a brand.'], figs: [{ img: 'bag-render-1', at: 'm8', cap: 'The pieces on a garment.', alt: 'Render of a figure in a hoodie, its chest covered with interlocking pieces' }] },
      { h: 'What a factory throws away', layout: 'plan', p: ['I looked at how a garment factory works and interviewed people there. Raw fabric that is left over can be sold on to other factories. <strong>Scraps that have already been cut cannot be processed again, so they are thrown away.</strong>'], figs: [{ at: 'm8', steps: [{ h: 'Drawing', t: 'The cut-outs are laid out in CAD.' }, { h: 'Cutting', t: 'The machine rolls the fabric out and feeds it to the cutter.' }, { h: 'Scraps', t: 'What lies between the cut-outs rolls into the bin.' }, { h: 'Waste', t: 'It is burnt or goes to landfill.' }], alt: 'How scraps appear, in four steps' }] },
      { h: 'An idea from old armour', layout: 'plan', p: ['When armour could not be cast in one plate, craftsmen in ancient China made small plates and wove them together into a full suit. <strong>Scraps can work the same way:</strong> each is too small for a garment, but many of them make a surface.'], figs: [{ at: 'm8', steps: [{ img: 'bag-armour-1', h: 'Make small plates' }, { img: 'bag-armour-2', h: 'Weave them together' }, { img: 'bag-armour-3', h: 'A suit of armour' }, { img: 'bag-armour-4', h: 'Cut pieces from scraps' }, { img: 'bag-armour-5', h: 'Connect the pieces' }, { img: 'bag-armour-6', h: 'A new material' }], alt: 'Armour above, fabric scraps below' }] },
      { h: 'Sketches', layout: 'plan', p: ['Woven together, the fabric gets a three-dimensional structure of its own. I looked for places where a brand could show it: on jackets, on hoodies, on bags.'], figs: [{ img: 'bag-sketch', at: 'm8 ink', alt: 'Sketches of garments, bags, pieces and grids' }] },
      { h: 'A grid that never ends', layout: 'plan', p: ['After many tries I found a grid system for shapes that lock together without end. <strong>It works on triangles and on squares.</strong> The first layer gives the shape, the second layer covers the joints of the first.', 'Each piece is held by snap buttons: one point carries the male half, the points around it the female half.'], figs: [{ at: 'm8', steps: [{ img: 'bag-grid-1', h: 'Pick a node', t: 'Every node of the grid can be a start.' }, { img: 'bag-grid-2', h: 'Grow a shape', t: 'Add nodes around it and join them.' }, { img: 'bag-grid-3', h: 'Repeat it', t: 'The outer points become the next centres.' }, { img: 'bag-grid-4', h: 'Find the centres', t: 'One for each piece of the first layer.' }, { img: 'bag-grid-5', h: 'Draw a second grid', t: 'It runs through those centres.' }, { img: 'bag-grid-6', h: 'Add the second layer', t: 'The same shape, turned, on the new grid.' }], alt: 'The grid, first layer above, second layer below' }] },
      { h: 'Tests in fabric', layout: 'plan', p: ['I cut the pieces from fabric and paper to see whether they hold, how they bend and what else they can carry, such as feathers or a second colour. The last test is a complete bag.'], figs: [{ img: 'bag-try-1', at: 'q1 sq', alt: 'Dark pieces locked in a triangular pattern' }, { img: 'bag-try-3', at: 'q2 sq', alt: 'Dark cross-shaped pieces with snap buttons' }, { img: 'bag-try-2', at: 'q3 sq', alt: 'Long dark pieces with snap buttons' }, { img: 'bag-try-4', at: 'q4 sq', alt: 'Orange and black cross-shaped pieces' }, { img: 'bag-try-5', at: 'q1 sq', alt: 'A piece with black feathers' }, { img: 'bag-try-7', at: 'q2 sq', alt: 'Orange and black pieces, locked together' }, { img: 'bag-try-9', at: 'q3 sq', alt: 'White paper pieces, laid out on a table' }, { img: 'bag-try-11', at: 'q4 sq', alt: 'A bag of red and black pieces' }] },
      { h: 'Cut in the same pass', layout: 'plan', p: ['A cutting machine cannot cut scraps again. <strong>So the small pieces have to be cut together with the garment,</strong> from the spaces between its parts.', 'They can be sold in three ways: as a bag that comes with the clothes, as a bag by itself, or one by one.'], figs: [{ at: 'm8', steps: [{ h: 'Fabric', t: 'One roll of raw material.' }, { h: 'One cut', t: 'Garment parts and small pieces together.' }, { h: 'Two products', t: 'The garment is sewn, the pieces become a bag.' }, { h: 'Shop', t: 'The clothes are sold inside the bag, which saves packaging.' }], alt: 'From fabric to shop, in four steps' }] },
      { h: 'From the bag to the jacket', layout: 'plan', p: ['The bag is also the box of parts. <strong>Take the pieces off and button them onto the clothes,</strong> in any pattern you like, and change it whenever you want.'], figs: [{ at: 'm8', steps: [{ img: 'bag-story-1', h: 'Unwrap it' }, { img: 'bag-story-2', h: 'Put on the matching clothes' }, { img: 'bag-story-3', h: 'Take the pieces off the bag' }, { img: 'bag-story-4', h: 'Button them on' }, { img: 'bag-story-5', h: 'Wear it' }, { img: 'bag-story-6', h: 'Change the pattern' }], alt: 'How someone uses it, in six steps' }] },
      { h: 'Renders', layout: 'plan', p: ['The same pieces in different colours and patterns, on the hoodie and on the bag that comes with it.'], figs: [{ img: 'bag-render-2', at: 'l4 tall', alt: 'Figure with blue pieces on the chest and a blue and white bag' }, { img: 'bag-render-3', at: 'r4 tall', alt: 'Figure with red and white pieces and a matching bag' }, { img: 'bag-render-4', at: 'm8', alt: 'Close view of the interlocking pieces' }] },
    ],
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

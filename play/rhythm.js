// Four-Key Rhythm, first version (ICM week 10). Zekai Wang, with help from ChatGPT.
let lanes = 4, laneWidth, hitLineY = 650;
let notes = [], spawnInterval = 45, noteSpeed = 4, hitWindow = 50;
let oscillators = [], freqs = [261.63, 329.63, 392.0, 523.25]; // C4, E4, G4, C5
let keyToLane = { D: 0, F: 1, J: 2, K: 3 };

function setup() {
  createCanvas(600, 800);
  laneWidth = width / lanes;
  for (let i = 0; i < lanes; i++) {
    const osc = new p5.Oscillator('sine');
    osc.freq(freqs[i]);
    osc.amp(0);
    osc.start();
    oscillators.push(osc);
  }
  userStartAudio();
  textAlign(CENTER, CENTER);
}

function draw() {
  background(20);
  drawLanes();
  if (frameCount % spawnInterval === 0) spawnRandomNote();
  for (let i = notes.length - 1; i >= 0; i--) {
    notes[i].update();
    notes[i].show();
    if (notes[i].y > height + 50) notes.splice(i, 1);
  }
  stroke(255, 200, 0);
  strokeWeight(3);
  line(0, hitLineY, width, hitLineY);
  noStroke();
  fill(255);
  textSize(28);
  ['D', 'F', 'J', 'K'].forEach((k, i) => text(k, laneWidth * (i + 0.5), hitLineY + 36));
}

function drawLanes() {
  stroke(80);
  strokeWeight(2);
  for (let i = 0; i < lanes; i++) line(i * laneWidth, 0, i * laneWidth, height);
}

function spawnRandomNote() {
  const laneIndex = floor(random(lanes));
  notes.push(new Note(laneIndex * laneWidth + laneWidth / 2, -20, laneIndex));
}

class Note {
  constructor(x, y, laneIndex) {
    this.x = x; this.y = y;
    this.laneIndex = laneIndex;
    this.hit = false;
  }
  update() { this.y += noteSpeed; }
  show() {
    noStroke();
    if (this.hit) fill(0, 255, 0); else fill(0, 150, 255);
    ellipse(this.x, this.y, laneWidth * 0.6, laneWidth * 0.6);
  }
}

function keyPressed() {
  const lane = keyToLane[key.toUpperCase()];
  if (lane !== undefined) handleHit(lane);
}

// Added for touch screens: tap a lane instead of its key
function mousePressed() {
  userStartAudio();
  if (mouseX >= 0 && mouseX < width) handleHit(floor(mouseX / laneWidth));
}

function handleHit(laneIndex) {
  let closestNote = null, closestDistance = Infinity;
  for (const n of notes) {
    if (n.laneIndex !== laneIndex || n.hit) continue;
    const d = abs(n.y - hitLineY);
    if (d < closestDistance) { closestDistance = d; closestNote = n; }
  }
  if (closestNote && closestDistance <= hitWindow) {
    closestNote.hit = true;
    oscillators[laneIndex].amp(0.4, 0.01);
    oscillators[laneIndex].amp(0, 0.2);
  }
}

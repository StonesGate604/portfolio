// The Game of music score life (ICM final). Zekai Wang, with the help of Gemini.
const GRID_ROWS = 32, GRID_COLS = 32, CELL_SIZE = 20;
const BLOCK_SIZE = 8, BLOCK_COLS = GRID_COLS / BLOCK_SIZE, BLOCK_ROWS = GRID_ROWS / BLOCK_SIZE;
let grid, nextGrid, frozenBlocks = [], currentBlockIndex = 0;
let soundLoop, synth, isFinished = false;
const melodyNotes = ['C3', 'E3', 'G3', 'B3', 'C4', 'D4', 'E4', 'G4', 'A4', 'B4', 'C5', 'D5', 'E5', 'G5', 'A5', 'C6'];

function setup() {
  createCanvas(GRID_COLS * CELL_SIZE, GRID_ROWS * CELL_SIZE);
  grid = makeEmptyGrid();
  nextGrid = makeEmptyGrid();
  resetSystem();
  synth = new p5.PolySynth();
  const reverb = new p5.Reverb();
  reverb.process(synth, 3, 2);
  soundLoop = new p5.SoundLoop(onStep, 0.25);
  textAlign(CENTER, CENTER);
  noStroke();
  // the page has a start button already, so the first round begins by itself where the browser allows sound
  if (navigator.userActivation?.hasBeenActive) begin();
}

function begin() { userStartAudio(); if (!soundLoop.isPlaying) soundLoop.start(); }

function draw() {
  background(10);
  if (!isFinished && frameCount % 5 === 0) nextGeneration();
  drawGrid();
  drawBlockLines();
  drawLabels();
  if (!isFinished) drawCursor(color(255, 50, 50), 'REC');
  else drawCursor(color(50, 255, 50), 'PLAY');
}

function mousePressed() {
  begin();
  if (isFinished) resetSystem();
}

function resetSystem() {
  for (let r = 0; r < GRID_ROWS; r++) for (let c = 0; c < GRID_COLS; c++) grid[r][c] = random() < 0.2 ? 1 : 0;
  frozenBlocks = Array(BLOCK_COLS * BLOCK_ROWS).fill(false);
  currentBlockIndex = 0;
  isFinished = false;
}

function makeEmptyGrid() { return Array.from({ length: GRID_ROWS }, () => Array(GRID_COLS).fill(0)); }
const blockOf = (r, c) => floor(r / BLOCK_SIZE) * BLOCK_COLS + floor(c / BLOCK_SIZE);

function nextGeneration() {
  for (let r = 0; r < GRID_ROWS; r++) {
    for (let c = 0; c < GRID_COLS; c++) {
      if (frozenBlocks[blockOf(r, c)]) { nextGrid[r][c] = grid[r][c]; continue; }
      const n = countNeighbors(r, c);
      nextGrid[r][c] = n === 3 || (grid[r][c] === 1 && n === 2) ? 1 : 0;
    }
  }
  [grid, nextGrid] = [nextGrid, grid];
}

function countNeighbors(r, c) {
  let sum = 0;
  for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
    if (dr || dc) sum += grid[(r + dr + GRID_ROWS) % GRID_ROWS][(c + dc + GRID_COLS) % GRID_COLS];
  }
  return sum;
}

function drawGrid() {
  for (let r = 0; r < GRID_ROWS; r++) for (let c = 0; c < GRID_COLS; c++) {
    if (grid[r][c] !== 1) continue;
    if (frozenBlocks[blockOf(r, c)]) fill(220); else fill(0, 255, 100);
    rect(c * CELL_SIZE, r * CELL_SIZE, CELL_SIZE, CELL_SIZE);
  }
}

function drawBlockLines() {
  stroke(255, 30);
  strokeWeight(1);
  for (let i = 0; i <= BLOCK_COLS; i++) line(i * BLOCK_SIZE * CELL_SIZE, 0, i * BLOCK_SIZE * CELL_SIZE, height);
  for (let i = 0; i <= BLOCK_ROWS; i++) line(0, i * BLOCK_SIZE * CELL_SIZE, width, i * BLOCK_SIZE * CELL_SIZE);
  noStroke();
}

const corner = i => [(i % BLOCK_COLS) * BLOCK_SIZE * CELL_SIZE, floor(i / BLOCK_COLS) * BLOCK_SIZE * CELL_SIZE];
// the more living cells in a block, the higher its note; under four it stays silent
function noteOf(i) {
  const bx = (i % BLOCK_COLS) * BLOCK_SIZE, by = floor(i / BLOCK_COLS) * BLOCK_SIZE;
  let count = 0;
  for (let r = by; r < by + BLOCK_SIZE; r++) for (let c = bx; c < bx + BLOCK_SIZE; c++) count += grid[r][c];
  return count < 4 ? null : melodyNotes[floor(constrain(map(count, 4, 40, 0, melodyNotes.length - 1), 0, melodyNotes.length - 1))];
}

function drawLabels() {
  frozenBlocks.forEach((frozen, i) => {
    const note = frozen && noteOf(i);
    if (!note) return;
    const [x, y] = corner(i);
    fill(255, 0, 100, 180);
    rect(x, y, 40, 20);
    fill(255);
    textSize(14);
    text(note, x + 20, y + 10);
  });
}

function drawCursor(col, label) {
  const [x, y] = corner(currentBlockIndex), w = BLOCK_SIZE * CELL_SIZE;
  noFill();
  stroke(col);
  strokeWeight(4);
  rect(x, y, w, w);
  noStroke();
  fill(col);
  textSize(12);
  textAlign(RIGHT, BOTTOM);
  text(label, x + w - 5, y + w - 5);
  textAlign(CENTER, CENTER);
}

function onStep(time) {
  const note = noteOf(currentBlockIndex);
  if (note) synth.play(note, 0.5, time, 0.2);
  if (!isFinished) frozenBlocks[currentBlockIndex] = true;
  currentBlockIndex = (currentBlockIndex + 1) % 16;
  if (currentBlockIndex === 0) isFinished = true;
}

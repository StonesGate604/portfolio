// Game of Music Life, first version (ICM week 12). Zekai Wang, with the help of ChatGPT.
const GRID_ROWS = 16, GRID_COLS = 16, CELL_SIZE = 30;
let grid, nextGrid, stepCol = 0, soundLoop, leadSynth, chordSynth, bassSynth;
const leadScale = ['E4', 'G4', 'A4', 'C5', 'D5', 'E5', 'G5', 'A5'];
const bassScale = ['C2', 'D2', 'F2', 'G2', 'A2'];
const chordSet = [['C3', 'E3', 'G3'], ['F3', 'A3', 'C4'], ['G3', 'B3', 'D4'], ['A3', 'C4', 'E4']];

function setup() {
  createCanvas(GRID_COLS * CELL_SIZE, GRID_ROWS * CELL_SIZE);
  grid = makeEmptyGrid();
  nextGrid = makeEmptyGrid();
  for (const row of grid) for (let c = 0; c < GRID_COLS; c++) row[c] = random() < 0.25 ? 1 : 0;
  leadSynth = new p5.PolySynth();
  chordSynth = new p5.PolySynth();
  bassSynth = new p5.MonoSynth();
  soundLoop = new p5.SoundLoop(onStep, 0.25);
  noStroke();
  if (navigator.userActivation?.hasBeenActive) mousePressed();
}

function mousePressed() { userStartAudio(); if (!soundLoop.isPlaying) soundLoop.start(); }

function draw() {
  background(0);
  for (let r = 0; r < GRID_ROWS; r++) for (let c = 0; c < GRID_COLS; c++) {
    if (grid[r][c] !== 1) fill(10);
    else if (r < 5) fill(0, 200, 255);
    else if (r < 11) fill(0, 255, 150);
    else fill(255, 200, 0);
    rect(c * CELL_SIZE, r * CELL_SIZE, CELL_SIZE - 1, CELL_SIZE - 1);
  }
  fill(255, 255, 255, 40);
  rect(stepCol * CELL_SIZE, 0, CELL_SIZE, height);
}

function makeEmptyGrid() { return Array.from({ length: GRID_ROWS }, () => Array(GRID_COLS).fill(0)); }

function nextGeneration() {
  for (let r = 0; r < GRID_ROWS; r++) for (let c = 0; c < GRID_COLS; c++) {
    let n = 0;
    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
      if (dr || dc) n += grid[(r + dr + GRID_ROWS) % GRID_ROWS][(c + dc + GRID_COLS) % GRID_COLS];
    }
    nextGrid[r][c] = n === 3 || (grid[r][c] === 1 && n === 2) ? 1 : 0;
  }
  [grid, nextGrid] = [nextGrid, grid];
}

function onStep(time) {
  playColumn(stepCol, time);
  stepCol = (stepCol + 1) % GRID_COLS;
  if (stepCol === 0) {
    nextGeneration();
    // the fuller the grid, the faster it plays
    soundLoop.interval = map(grid.flat().reduce((a, b) => a + b, 0) / (GRID_ROWS * GRID_COLS), 0, 1, 0.5, 0.1);
  }
}

// top rows: melody, middle: chords, bottom: bass
function playColumn(col, time) {
  const alive = (from, to) => grid.slice(from, to).some(row => row[col] === 1);
  for (let r = 0; r < 5; r++) if (grid[r][col] === 1) leadSynth.play(leadScale[r], 0.3, time, 0.15);
  if (alive(5, 11)) for (const n of chordSet[col % chordSet.length]) chordSynth.play(n, 0.2, time, 0.35);
  if (alive(11, GRID_ROWS)) bassSynth.play(bassScale[col % bassScale.length], 0.4, time, 0.3);
}

// Life Garden, ICM midterm. Zekai Wang. The basic Game of Life follows a video tutorial, written with help from AI.
let grid;
const SIZE = 12, RADIUS = 4, THICKNESS = 2;

function setup() {
  createCanvas(windowWidth, windowHeight);
  grid = new Grid(floor(width / SIZE) + 1, floor(height / SIZE) + 1, SIZE, true);
  grid.randomize(0.5); // random first pattern
  colorMode(HSB);
  noStroke();
  fill(210);
}

function draw() {
  if (frameCount % 2 == 0) {
    background(210);
    grid.step();
    grid.draw();
  }
}

function mousePressed() {
  stampRing(floor(mouseX / grid.s), floor(mouseY / grid.s), RADIUS, THICKNESS);
}

function stampRing(cx, cy, r = 3, t = 1) {
  const rMin = r - 0.5, rMax = r + t - 0.5;
  for (let dy = -r - t; dy <= r + t; dy++) {
    for (let dx = -r - t; dx <= r + t; dx++) {
      const d = dist(0, 0, dx, dy);
      if (d >= rMin && d <= rMax) grid.cells[cy + dy]?.[cx + dx]?.setAlive(true);
    }
  }
}

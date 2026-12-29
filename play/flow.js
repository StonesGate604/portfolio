// Flow Lines. Zekai Wang, Introduction to Computational Media, NYU ITP.
let colors256 = [];
const nAgents = 400;
let agent = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
  colorMode(HSB, 360, 100, 100);
  for (let i = 0; i < 256; i++) colors256.push(color(map(i, 0, 255, 0, 360), 80, 100));
  begin();
}

function begin() {
  background(0, 0, 0);
  agent = [];
  for (let i = 0; i < nAgents; i++) agent.push(new Agent(0, i * (width / nAgents) + randomGaussian() * 20, i));
}

function draw() {
  for (const a of agent) a.update();
}

class Agent {
  constructor(x0, y0, number) {
    this.p = createVector(x0, y0);
    this.color = colors256[number % 256];
    this.scale = 5;
  }
  update() {
    this.p.x += vector_field(this.p.x, this.p.y, this.scale).x;
    this.p.y += vector_field(this.p.x, this.p.y, this.scale).y;
    if (frameCount % 20 == 0) {
      noStroke();
      fill(this.color);
      circle(this.p.x, this.p.y, 16);
    }
  }
}

// the direction of the current at a point
function vector_field(x, y, myScale) {
  x = map(x, 0, width, -myScale, myScale);
  y = map(y, 0, height, -myScale, myScale);
  const k1 = 5, k2 = 3;
  return createVector(1, sin(k2 * x) - cos(k1 * x) + map(noise(x, y), 0, 1, -1, 1));
}

// The original saves a picture on a click; here a click starts a new one
function mousePressed() { noiseSeed(random(1e6)); begin(); }

// Follow the Mouse. Zekai Wang, Introduction to Computational Media, NYU ITP.
// Based on "210608" by Sayama, https://openprocessing.org/sketch/1214064 (mountain() is from there).
// Licence, as for the original: CC BY-NC-SA 4.0
let d, c1, c2;

function setup() {
  d = min(windowWidth, windowHeight);
  createCanvas(d, d);
  c1 = random(0, 255);
  c2 = random(0, 255);
}

function draw() {
  background(255, 100);
  noStroke();
  fill(0);

  const angle = atan2(mouseY - d / 2, mouseX - d / 2);
  const distance = dist(mouseX, mouseY, d / 2, d / 2);
  const distanceRatio = map(distance, 0, d / 2, 0, 4);

  push();
  translate(d / 2, d / 2);
  rotate(angle + HALF_PI);

  const span = width / 3.4, noffs = 0.35, cycle = 480;
  const nRad = ((frameCount % cycle) / cycle) * TAU;
  const nx = cos(nRad) * noffs, ny = sin(nRad) * noffs;
  const h = (span / 2) * distanceRatio * (pow(noise(nx, ny * 1.2), 2) * 1.2 + 0.1);
  const topRatio = noise(nx * 3, ny * 3, 10) + 0.1;
  mountain(0, 0, span / 1.2, h, topRatio);
  pop();
}

function mountain(gx, gy, rx, h, topRatio) {
  ellipseMode(CENTER);
  push();
  translate(gx, gy);
  let ratio = 1;
  for (let i = 0; i > -h; i -= 1) {
    ratio = pow(map(i, 0, -h, 1, topRatio), 3);
    fill(map(i, 0, -h, 255, 0));
    ellipse(0, i, rx * ratio, rx * ratio);
  }
  colorMode(HSB);
  fill(c1, c2, 100);
  ellipse(0, -h, rx * ratio, rx * ratio);
  pop();
}

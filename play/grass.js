// Grass in the Wind. Zekai Wang, It's Shader Time, NYU ITP. The noise part with help from Gemini.
let rows = 50, cols = 50, spacing = 10;
let windIntensity = 1.2, threshold = 80, grassWidth = 6;
let grid = [];

function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);
  ortho();
  for (let y = 0; y < rows; y++) {
    grid[y] = [];
    for (let x = 0; x < cols; x++) grid[y][x] = { offx: random(-5, 5), offy: random(-5, 5), hFactor: random(0.8, 1.2) };
  }
}

function draw() {
  background(10, 20, 30);
  // the field is drawn for a frame 640 wide and grows or shrinks with it
  const k = width / 640;
  scale(k);
  rotateX(PI / 3);
  translate((-cols * spacing) / 2, (-rows * spacing) / 2);
  const timeW = frameCount * 0.02;

  // where the mouse touches the field
  const gridX = (mouseX - width / 2) / k + (cols * spacing) / 2;
  const gridY = (mouseY - height / 2) / k / cos(PI / 3) + (rows * spacing) / 2 + 50;

  noStroke();
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const config = grid[y][x];
      const posX = x * spacing + config.offx, posY = y * spacing + config.offy;
      const d = dist(posX, posY, gridX, gridY);
      let mousePushX = 0, mousePushY = 0;
      if (d < threshold && d > 0) {
        const force = pow((threshold - d) / threshold, 2) * 60;
        mousePushX = ((posX - gridX) / d) * force;
        mousePushY = ((posY - gridY) / d) * force;
      }
      const offsetX = noise(x * 0.1, y * 0.1, timeW) * 35 * windIntensity + mousePushX;
      const offsetY = noise(y * 0.1, x * 0.1, timeW) * 40 * windIntensity + mousePushY;
      const grassHeight = (50 + noise(x, y) * 30) * config.hFactor;
      beginShape(TRIANGLE_STRIP);
      fill(50, 80, 90);
      vertex(posX - grassWidth / 2, posY, 0);
      vertex(posX + grassWidth / 2, posY, 0);
      fill(100, map(d, threshold, 0, 255, 10, true), 150);
      vertex(posX + offsetX, posY + offsetY, grassHeight);
      endShape();
    }
  }
}

function windowResized() { resizeCanvas(windowWidth, windowHeight); ortho(); }

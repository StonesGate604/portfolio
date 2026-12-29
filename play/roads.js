// Two Roads (ICM week 3). Zekai Wang and Jerome Huang.
// https://editor.p5js.org/yh6371/sketches/f5O_5sXLP
// Two choices, each with a 50% chance of leading to either outcome. Any choice can turn out "good" or "bad";
// what matters is making a choice, and the process of choosing.
let A, B;
let state = 1;
let startAnimation = true;
let sceneMode = null; // Jerome

// Zekai
function setup() {
  colorMode(HSB);
  createCanvas(1000, 1000);
  strokeCap(SQUARE);
  softReset();
}

function softReset() {
  background(255);
  state = 1;
  startAnimation = true;
  A = { x1: width / 2, y1: height / 2, x2: width / 2 + random(-5, 5), y2: height / 2 - 12, angle: random(-0.1, 0.1), volume: 70 };
  B = { x1: width / 2, y1: height / 2, x2: width / 2 + random(-5, 5), y2: height / 2 + 10, angle: random(-0.1, 0.1), volume: 60 };
  sceneMode = null;
}

function mousePressed() {
  if (state !== 1) return softReset(); // added for touch screens, which have no space key
  if (dist(mouseX, mouseY, A.x2, A.y2) <= 100) state = 2;
  else if (dist(mouseX, mouseY, B.x2, B.y2) <= 100) state = 3;
  else return;
  sceneMode = random() < 0.5 ? 'color' : 'mono'; // Jerome
}

function draw() {
  if (startAnimation) {
    if (A.volume >= 30) A = branchBlock(A.x1, A.y1, A.x2, A.y2, random(20, 30), A.angle, A.volume);
    else startAnimation = false;
    if (B.volume >= 30) B = branchSmooth(B.x1, B.y1, B.x2, B.y2, random(20, 30), B.angle, B.volume);
    if (A.volume % 14 == 0) {
      A.angle = random(-0.08, 0.08);
      B.angle = random(-0.08, 0.08);
    }
  } else if (state == 1) {
    // end of the first road
    push();
    translate(A.x2, A.y2);
    rotate(atan2(A.y2 - A.y1, A.x2 - A.x1));
    fill(70);
    rect(-30, -30, 60, 60);
    pop();

    // end of the second road
    push();
    fill(292, 72, 89);
    circle(B.x2, B.y2, 50);
    if (frameCount % 4 == 0) {
      fill(33, 255, 255);
      circle(B.x2 + 30, B.y2 - 22, 2);
      fill(22, 255, 255);
      circle(B.x2 + 60, B.y2 - 33, 12);
      fill(112, 255, 255);
      circle(B.x2 + 44, B.y2 + 22, 10);
    }
    pop();
  }

  // prompt - Jerome
  push();
  textAlign(CENTER, TOP);
  noStroke();
  fill(0, 0, 20, 0.9);
  textSize(22);
  text('Two roads diverge. click the road’s far end to choose your way.', width / 2, 20);
  pop();

  if (state == 2 || state == 3) renderScene();
}

function branchBlock(x1R, y1R, x2R, y2R, weightR, angleR, volumeR) {
  const startP = createVector(x1R, y1R), endP = createVector(x2R, y2R);
  const vec = p5.Vector.sub(endP, startP);
  noStroke();
  fill(25, 0, map(weightR, 30, 20, 50, 100));
  push();
  translate((x1R + x2R) / 2, (y1R + y2R) / 2);
  rotate(atan2(vec.y, vec.x));
  rectMode(CENTER);
  rect(0, 0, vec.mag(), weightR, 2);
  pop();
  return onward(endP, vec, weightR, angleR, volumeR);
}

function branchSmooth(x1R, y1R, x2R, y2R, weightR, angleR, volumeR) {
  const startP = createVector(x1R, y1R), endP = createVector(x2R, y2R);
  const vec = p5.Vector.sub(endP, startP);
  push();
  noStroke();
  fill(constrain(map(volumeR, 70, 30, 200, 320), 0, 360), 80, 90, 0.9);
  circle((x1R + x2R) / 2 + random(-5, 5), (y1R + y2R) / 2 + random(-5, 5), (2000 / volumeR) * noise(0.1, 0.9));
  pop();
  return onward(endP, vec, weightR, angleR, volumeR);
}

function onward(from, vec, weight, angle, volume) {
  const to = p5.Vector.add(from, vec.copy().rotate(angle));
  return { x1: from.x, y1: from.y, x2: to.x, y2: to.y, weight, angle, volume: volume - 1 };
}

// Jerome
function renderScene() {
  if (sceneMode === 'color') {
    // Result 1
    background('white');
    noStroke();
    for (let i = 0; i < 60; i++) {
      const a = i * 0.2 + frameCount * 0.02;
      const r = 40 + (i % 12) * 10;
      const x = width / 2 + cos(a) * (width * 0.25 + r);
      const y = height / 2 + sin(a * 1.1) * (height * 0.18 + r * 0.5);
      fill((i * 23) % 360, 70, 90, 0.6);
      circle(x, y, 10 + 4 * sin(a * 2.3));
    }
  } else {
    // Result 2
    background(0, 0, 92);
    noStroke();
    push();
    rectMode(CENTER);
    for (let i = 0; i < 36; i++) {
      const a = i * 0.18 + frameCount * 0.006;
      const r = 30 + (i % 10) * 8;
      const x = width / 2 + cos(a) * (width * 0.12 + r * 0.6);
      const y = height / 2 + sin(a * 0.9) * (height * 0.08 + r * 0.4);
      fill(0, 0, 30 + (i % 6) * 8, 0.75);
      rect(x, y, 20, 20, 2);
    }
    pop();
  }
  noStroke();
  fill(0, 0, 20, 0.8);
  textSize(22);
  textAlign(LEFT, BOTTOM);
  text('Press SPACE or click to choose again', 20, height - 16);
}

function keyPressed() {
  if (key === ' ') { softReset(); return false; }
}

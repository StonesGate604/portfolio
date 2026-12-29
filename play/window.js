// Foggy Window (ICM week 9). Zekai Wang. Hand tracking by ml5.js.
let cam, maskG, handPose, hands = [];
let dropX = [], dropY = [0, 0, 0], dspeed = [];

function setup() {
  pixelDensity(1);
  createCanvas(640, 480);
  maskG = createGraphics(width, height);
  maskG.noStroke();
  maskG.fill(0);
  for (let i = 0; i < 3; i++) {
    dropX[i] = random(0, width);
    dspeed[i] = random(0, 2);
  }
  cam = openCamera(640, 480);
  // the window shows at once; wiping by hand starts when the hand model has loaded
  if (cam && window.ml5) handPose = ml5.handPose({ runtime: 'mediapipe', solutionPath: 'https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1675469240', maxHands: 1 }, () => handPose.detectStart(cam, results => { hands = results; }));
}

function draw() {
  if (!cam) return;
  background(0);
  const clear = cam.get(), blurred = cam.get();
  blurred.filter(BLUR, 5);
  image(blurred, 0, 0, width, height);
  noStroke();
  fill(255, 255, 255, 60);
  rect(0, 0, width, height);

  // drops run down and leave clear lines
  for (let i = 0; i < dropX.length; i++) {
    maskG.circle(dropX[i], dropY[i], 10);
    dropY[i] += dspeed[i];
  }
  // the tip of the index finger, or the mouse, wipes
  const tip = hands[0]?.keypoints[8];
  if (tip) wipe(tip.x, tip.y);
  if (mouseIsPressed) wipe(mouseX, mouseY);

  clear.mask(maskG);
  image(clear, 0, 0, width, height);
}

function wipe(x, y) {
  maskG.circle(x, y, 20);
  if (random() >= 0.95) { dropX.push(x); dropY.push(y); dspeed.push(random(0, 2)); }
}

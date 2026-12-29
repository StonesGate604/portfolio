// A Cup of Rain in the browser: the same 16 x 16 lights and the same rule from rainfall to number of lights as the Arduino code.
// The grains here are a small stand-in for the Adafruit PixelDust library the real object uses.
const zh = new URLSearchParams(location.search).get('lang') === 'zh', calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const canvas = document.querySelector('canvas'), g = canvas.getContext('2d'), range = document.querySelector('input'), out = document.querySelector('output');
document.querySelector('label span').textContent = zh ? '雨量' : 'Rain';
canvas.setAttribute('aria-label', zh ? '发光的烧杯，拖动或按左右方向键来倾斜' : 'Glowing beaker. Drag it or use the left and right arrow keys to tilt it');
const N = 16, MIN = 32, MAX = 120, lit = new Uint8Array(N * N), glow = new Float32Array(N * N);
let grains = [], angle = 0, aim = 0, held = null, touched = false, W, H, U;

const amount = mm => MIN + Math.trunc(Math.min(1, mm / 50) * (MAX - MIN));
const fill = () => {
  const n = amount(+range.value);
  while (grains.length > n) { const [x, y] = grains.pop(); lit[y * N + x] = 0; }
  for (let y = 0; grains.length < n && y < N; y++) for (let x = 0; x < N && grains.length < n; x++) if (!lit[y * N + x]) { lit[y * N + x] = 1; grains.push([x, y]); }
  out.textContent = zh ? `${range.value} 毫米，亮 ${n} 盏灯` : `${range.value} mm, ${n} lights on`;
};
range.addEventListener('input', fill);

const WAYS = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
// water finds its level: a grain that is stuck slides sideways if a lower free place can be reached that way
const free = (x, y) => x >= 0 && y >= 0 && x < N && y < N && !lit[y * N + x];
const lower = (p, [sx, sy], [dx, dy]) => { for (let x = p[0] + sx, y = p[1] + sy; free(x, y); x += sx, y += sy) if (free(x + dx, y + dy)) return true; return false; };
const step = () => {
  const a = Math.PI / 2 - angle, dx = Math.cos(a), dy = Math.sin(a), near = Math.round(a / (Math.PI / 4));
  grains.sort((p, q) => (q[0] - p[0]) * dx + (q[1] - p[1]) * dy);
  for (const p of grains) {
    const side = Math.random() < .5 ? 1 : -1;
    for (const k of [near, near + side, near - side, near + 2 * side]) {
      const [wx, wy] = WAYS[((k % 8) + 8) % 8], x = p[0] + wx, y = p[1] + wy;
      if ((k === near + 2 * side ? !lower(p, WAYS[((k % 8) + 8) % 8], WAYS[((near % 8) + 8) % 8]) : wx * dx + wy * dy < .08) || x < 0 || y < 0 || x >= N || y >= N || lit[y * N + x]) continue;
      lit[p[1] * N + p[0]] = 0; lit[y * N + x] = 1; p[0] = x; p[1] = y; break;
    }
  }
};

const size = () => { const d = Math.min(2, devicePixelRatio || 1); W = canvas.clientWidth; H = canvas.clientHeight; canvas.width = W * d; canvas.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); U = Math.min(W / 27, H / 25.5); };
addEventListener('resize', size);

const draw = () => {
  g.clearRect(0, 0, W, H); g.save(); g.translate(W / 2, H / 2); g.rotate(angle); g.scale(U, U);
  // the outline of the enclosure: square, round at the bottom, a spout at the top right
  g.beginPath(); g.moveTo(-9, -9.2); g.lineTo(10.3, -9.2); g.quadraticCurveTo(10.8, -9.1, 10.5, -8.5); g.lineTo(9, -6.4); g.lineTo(9, 7); g.quadraticCurveTo(9, 9.4, 6.6, 9.4); g.lineTo(-6.6, 9.4); g.quadraticCurveTo(-9, 9.4, -9, 7); g.closePath();
  g.fillStyle = '#34333d'; g.fill(); g.save(); g.clip(); g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < N * N; i++) if (glow[i] > .02) { const x = i % N - 7.5, y = (i / N | 0) - 7.4, r = g.createRadialGradient(x, y, 0, x, y, 1.9); r.addColorStop(0, `rgba(118,112,255,${.34 * glow[i]})`); r.addColorStop(1, 'rgba(118,112,255,0)'); g.fillStyle = r; g.fillRect(x - 2, y - 2, 4, 4); }
  g.restore();
  for (let i = 0; i < N * N; i++) { g.beginPath(); g.arc(i % N - 7.5, (i / N | 0) - 7.4, .22, 0, 7); g.fillStyle = glow[i] > .05 ? `rgba(240,242,255,${glow[i]})` : 'rgba(255,255,255,.07)'; g.fill(); }
  g.lineWidth = .06; g.strokeStyle = '#111'; g.stroke(new Path2D('M-9 -9.2H10.3Q10.8 -9.1 10.5 -8.5L9 -6.4V7Q9 9.4 6.6 9.4H-6.6Q-9 9.4 -9 7Z')); g.restore();
};

canvas.addEventListener('pointerdown', e => { held = { x: e.clientX, aim }; touched = true; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener('pointermove', e => { if (held) aim = Math.max(-2.2, Math.min(2.2, held.aim + (e.clientX - held.x) / Math.max(180, W * .3))); });
const drop = () => { held = null; aim = 0; };
for (const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, drop);
canvas.addEventListener('keydown', e => { const d = { ArrowLeft: -.2, ArrowRight: .2 }[e.key]; if (d) { touched = true; aim = Math.max(-2.2, Math.min(2.2, aim + d)); e.preventDefault(); } });
canvas.addEventListener('blur', drop);

let last = 0;
const loop = t => {
  if (t - last > 30) {
    last = t; if (!touched && !calm) aim = Math.sin(t / 1500) * .42;
    angle += (aim - angle) * .16; step(); step();
    for (let i = 0; i < N * N; i++) glow[i] += (lit[i] - glow[i]) * .5;
    draw();
  }
  requestAnimationFrame(loop);
};
size(); fill();
for (let i = grains.length; i--;) { lit[grains[i][1] * N + grains[i][0]] = 0; grains[i][1] = N - 1 - grains[i][1]; }
for (const [x, y] of grains) lit[y * N + x] = 1;
requestAnimationFrame(loop);

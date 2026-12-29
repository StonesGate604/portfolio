/* The VR Rehab Table at work, flat, in the manner of the Realinker drawings. One picture with one border.
   Grey is real: the table from above and the person at it. Warm is virtual: what the headset shows.
   The orange line between them slides away when the headset shows the real room, and the whole table is there to turn.
   Orange inside the picture is the touch pad, and the thing that it moves in the game.
   Every frame is drawn from the time t, the place of the tool v (0 to 1) and the small state g of the game. */
const TAU = Math.PI * 2, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = u => { u = clamp(u); return u * u * (3 - 2 * u); };
const ramp = (t, a, b) => ease((t - a) / (b - a)), mix = (a, b, u) => a + (b - a) * u, n = v => v.toFixed(1), sin = Math.sin, cos = Math.cos;
const many = (k, f) => [...Array(k)].map((_, i) => f(i)).join('');

/* When each step of a round begins, in seconds: reach for the tool, the game comes in, play, it leaves, let go, turn */
const REACH = 1, SWITCH = 1.5, PLAY = 2.4, PLAYED = 8.8, BACK = 9.6, FREE = 9.9, END = 11.4;

const line = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const shape = (d, c) => `<path d="${d}" fill="${c}"/>`;
const box = (x, y, w, h, c, r = 0) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}" fill="${c}"/>`;
const ball = (x, y, r, c) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${c}"/>`;
const HOT = '#e05b32', RUST = '#b8431d', PEACH = '#ffc09b', CREAM = '#fff6e0', GOLD = '#ffb84d', BROWN = '#5c4a48', INK = '#2b2b2b', PART = '#fbfbfa', EDGE = '#a5a5a2';
const part = d => `<path d="${d}" fill="${PART}" stroke="${EDGE}" stroke-width="3" stroke-linejoin="round"/>`;

/* ---- The six tools. y grows toward the person; 0,0 is the middle of the segment. ----
   draw(v) is the tool, hands(v) where the left and the right hand hold it, auto(u) how it moves by itself. */
const TOOLS = [
  { // sliding track, for the elbow
    draw: v => { const y = mix(-30, 26, v); return part('M-27 -64H27V68H-27Z') + line(`M0 -56${many(12, i => `L${i % 2 ? 8 : -8} ${n(-54 + (y + 44) * (i + .5) / 12)}`)}L0 ${n(y - 8)}`, EDGE, 3) + part(`M-36 ${n(y - 14)}H36V${n(y + 12)}H-36Z`) + line(`M-30 ${n(y + 22)}H30`, HOT, 16); },
    hands: v => [null, [6, mix(-30, 26, v) + 22]],
    auto: u => { u %= 2.1; return ramp(u, .1, 1.15) - clamp((u - 1.4) / .14); },
  },
  { // two cranks, for both arms
    draw: v => { const y = 34 * cos(v * TAU * 2); return part('M-8 -58H8V44H34V58H-34V44H-8Z') + line('M-36 -8H36', EDGE, 8) + part('M-19 -28H19V10H-19Z') + [-1, 1].map(s => line(`M${s * 36} -8V${n(s * y - 8)}`, EDGE, 8) + line(`M${s * 44} ${n(s * y - 8)}H${s * 74}`, HOT, 16)).join(''); },
    hands: v => { const y = 34 * cos(v * TAU * 2); return [[-58, -y - 8], [58, y - 8]]; },
    auto: u => u * .42,
  },
  { // doorknob with a spring, for the forearm
    draw: v => { const a = mix(-1.1, 1.1, v); return part('M-32 34L-12 -26H12L32 34Z') + part('M-11 -66H11V-10H-11Z') + ball(0, 28, 31, HOT) + `<g transform="translate(0 28) rotate(${n(a * 57.3)})">${line('M0 -12V-23', CREAM, 6)}</g>`; },
    hands: () => [null, [0, 46]],
    auto: u => { u %= 1.9; return ramp(u, .1, .7) - ramp(u, .95, 1.35); },
  },
  { // a rope through a board, one arm and then the other
    draw: v => { const l = mix(6, 46, 1 - v), r = mix(6, 46, v); return line(`M-28 ${n(l)}V-36Q-28 -58 0 -58Q28 -58 28 -36V${n(r)}`, INK, 4) + `<circle cy="-52" r="15" fill="${PART}" stroke="${EDGE}" stroke-width="3"/>` + part('M-62 -22H62V-8H-62Z') + [[-28, l], [28, r]].map(([x, y]) => line(`M${x - 15} ${n(y + 16)}H${x + 15}`, HOT, 16)).join(''); },
    hands: v => [[-28, mix(6, 46, 1 - v) + 18], [28, mix(6, 46, v) + 18]],
    auto: u => .5 - .5 * cos(u * TAU / 2.4),
  },
  { // a wheel, for the shoulder. It stands on the table; here it lies down so that it can be read
    draw: v => { const a = mix(-1.35, 1.35, v); return part('M-9 -80H9V-30H-9Z') + `<circle cy="2" r="57" fill="${PART}" stroke="${EDGE}" stroke-width="3"/><g transform="translate(0 2) rotate(${n(a * 57.3)})">` + line('M0 -54V54M-46.8 -27L46.8 27M-46.8 27L46.8 -27', EDGE, 3) + ball(0, 38, 14, HOT) + '</g>' + ball(0, 2, 10, EDGE); },
    hands: v => { const a = mix(-1.35, 1.35, v); return [null, [-38 * sin(a), 2 + 38 * cos(a)]]; },
    auto: u => .5 + .5 * sin(u * TAU / 3.6),
  },
  { // grip strengthener, for the hand
    draw: v => { const s = 1 - .3 * v; return part('M-12 -72H12V-28H-12Z') + `<g transform="translate(0 8) scale(${s.toFixed(3)} 1)"><ellipse rx="31" ry="42" fill="none" stroke="${EDGE}" stroke-width="23"/><ellipse rx="31" ry="42" fill="none" stroke="${PART}" stroke-width="17"/>` + line('M30 -11Q33 8 26 25', HOT, 17) + '</g>'; },
    hands: v => [null, [mix(24, 14, v), 22]],
    auto: u => { u %= 4.6; return ramp(u, 1.1, 1.6) - ramp(u, 3.7, 3.95); },
  },
];

/* ---- The town of the games, as a skyline ---- */
const roof = (x, y, w, h, wall, top) => box(x, y - h, w, h, wall) + shape(`M${x - 18} ${y - h + 2}Q${x + 6} ${y - h - 6} ${x + 16} ${y - h - 32}H${x + w - 16}Q${x + w - 6} ${y - h - 6} ${x + w + 18} ${y - h + 2}Z`, top);
const sky = box(-100, 0, 650, 480, '#ffe0cd') + ball(372, 86, 40, GOLD);
const roofs = y => [[-90, 100, 120], [28, 76, 70], [330, 84, 84], [436, 110, 140]].map(([x, w, h]) => roof(x, y, w, h, '#ffd0b3', PEACH)).join('');
const ground = y => box(-100, y, 650, 480 - y, RUST);

/* ---- The six games, in a field 450 wide and 480 high. step(g, v, dt) moves the state, draw(g, v) returns the picture ---- */
const GAMES = [
  { // the slingshot
    new: () => ({ fly: -1, ring: 0, was: 0, top: 0 }),
    step(g, v, dt) { g.top = v > g.was ? v : g.top; if (g.fly < 0 && g.top > .5 && v < g.top - .25) { g.fly = 0; g.top = 0; } g.was = v; if (g.fly >= 0 && (g.fly += dt / .38) >= 1) { g.fly = -1; g.ring = 1; } g.ring = Math.max(0, g.ring - dt / .6); },
    draw(g, v) {
      const y = 268 + 92 * v, away = g.fly >= 0, u = clamp(g.fly), tie = away ? '225 270' : `${n(225 - 16)} ${n(y)}`, tie2 = away ? '225 270' : `${n(225 + 16)} ${n(y)}`;
      return sky + roofs(330) + ground(330) + box(213, 230, 24, 100, BROWN) + ball(225, 146, 108, BROWN) + ball(225, 146, 84, CREAM) + ball(225, 146, 58, PEACH) + ball(225, 146, 30, GOLD) + (g.ring ? `<circle cx="225" cy="146" r="${n(30 + 100 * (1 - g.ring))}" fill="none" stroke="${HOT}" stroke-width="7" opacity="${g.ring.toFixed(2)}"/>` : '')
        + line('M225 500V392Q150 372 150 268M225 392Q300 372 300 268', INK, 26) + line(`M150 268L${tie}M300 268L${tie2}`, HOT, 7) + (away ? ball(225, mix(270, 146, u), mix(24, 10, u), HOT) : ball(225, y, 24, HOT));
    },
  },
  { // the bicycle, turned by hand
    new: () => ({ way: 0, was: null, speed: 0 }),
    step(g, v, dt) { if (g.was != null && dt) { let d = Math.abs(v - g.was); if (d > .5) d = 1 - d; g.speed = mix(g.speed, Math.min(1.6, d / dt * 1.7), .12); } g.was = v; g.way += g.speed * dt; },
    draw(g, v) {
      const y = 52 * cos(v * TAU * 2), put = (z, x) => [225 + x / z, 190 + 150 / z];
      const row = [...Array(7)].map((_, i) => [7.6 - ((g.way * 1.6 + i * 1.05) % 7.35), i]).sort((a, b) => b[0] - a[0]);
      return sky + box(-100, 190, 650, 300, PEACH) + shape('M219 190H231L620 480H-170Z', RUST)
        + row.map(([z, i]) => { const s = 1 / z, [x1, y1] = put(z, 0), w = 8 * s, h = 34 * s; return shape(`M${n(x1 - w)} ${n(y1)}H${n(x1 + w)}L${n(x1 + w * 1.3)} ${n(y1 + h)}H${n(x1 - w * 1.3)}Z`, CREAM) + [-1, 1].map(k => { const [x, yy] = put(z, k * 400); return `<g transform="translate(${n(x)} ${n(yy)}) scale(${(s * 1.7).toFixed(3)})" opacity="${clamp((7.4 - z) * 1.5).toFixed(2)}">${roof(-60, 0, 120, 96, ['#ffd0b3', '#f3a37b', '#ffb48f'][i % 3], ['#e58a5f', RUST, '#d9774b'][i % 3])}</g>`; }).join(''); }).join('')
        + line(`M225 480V360M165 372H285M165 372V${n(372 - y)}M285 372V${n(372 + y)}`, INK, 16) + line(`M150 ${n(372 - y)}H78M300 ${n(372 + y)}H372`, HOT, 32) + box(193, 338, 64, 66, INK, 10);
    },
  },
  { // the pins
    new: () => ({ turn: 0, stuck: [30, 105, 200, 290], fly: -1, was: 0, lost: 0 }),
    step(g, v, dt) {
      g.turn = (g.turn + 32 * dt) % 360;
      if (v > .95 && g.was <= .95 && g.fly < 0 && !g.lost) g.fly = 0; g.was = v;
      if (g.fly >= 0 && (g.fly += dt / .3) >= 1) { const a = (360 - g.turn) % 360, hit = g.stuck.some(b => Math.abs((a - b + 540) % 360 - 180) < 9); g.fly = -1; if (hit) g.lost = 1; else { g.stuck.push(a); if (g.stuck.length > 14) g.stuck.shift(); } }
      g.lost = Math.max(0, g.lost - dt / .5);
    },
    draw(g, v) {
      const pin = (y, x = 0, a = 1) => `<g transform="translate(${n(225 + x)} ${n(y)})" opacity="${a.toFixed(2)}">${line('M0 0V44', HOT, 7) + ball(0, 48, 11, HOT)}</g>`;
      return sky + roofs(380) + ground(380) + box(214, 180, 22, 200, BROWN)
        + `<g transform="translate(225 160) rotate(${n(g.turn)})">${g.stuck.map(a => `<g transform="rotate(${n(a)})">${line('M0 60V122', INK, 6) + ball(0, 127, 10, INK)}</g>`).join('') + ball(0, 0, 84, BROWN) + ball(0, 0, 62, CREAM) + ball(0, 0, 38, PEACH) + ball(0, 0, 14, GOLD)}</g>`
        + (g.fly >= 0 ? pin(mix(330, 238, g.fly)) : g.lost ? pin(mix(350, 240, g.lost), 90 * (1 - g.lost), g.lost) : '')
        + ball(225, 396, 58, INK) + many(9, i => { const a = (-120 + i * 30) / 57.3; return line(`M${n(225 + 68 * sin(a))} ${n(396 - 68 * cos(a))}L${n(225 + 80 * sin(a))} ${n(396 - 80 * cos(a))}`, i / 8 <= v + .02 ? HOT : PEACH, 6); }) + `<g transform="translate(225 396) rotate(${n(mix(-120, 120, v))})">${line('M0 -18V-40', HOT, 11)}</g>`;
    },
  },
  { // the boat
    new: () => ({ way: 0, was: .5, x: 0 }),
    step(g, v, dt) { const d = v - g.was; g.was = v; g.way += Math.abs(d) * 90 + 16 * dt; g.x = mix(g.x, (v - .5) * 26, .06); },
    draw(g, v) {
      const wave = (x, i) => { const y = (i * 79 + g.way * 1.2) % 560 - 40; return line(`M${x} ${n(y)}q16 -11 32 0t32 0`, '#a9d7e4', 7); }, oar = (s, u) => `<g transform="translate(${s * 52} 30) rotate(${n(s * mix(-36, 32, u))})">${line(`M${s * -16} 0H${s * 116}`, HOT, 9) + line(`M${s * 104} 0H${s * 138}`, HOT, 28)}</g>`;
      return box(-100, 0, 650, 480, '#7db9cf') + many(7, i => wave([30, 330, 150, 380, 60, 270, 0][i], i)) + shape('M-100 0H18Q-14 120 14 240T0 480H-100Z', PEACH) + shape('M550 0H438Q462 130 430 250T448 480H550Z', PEACH)
        + `<g transform="translate(${n(225 + g.x * 1.2)} 238) rotate(${n(g.x * .4)})">${oar(-1, 1 - v) + oar(1, v) + shape('M0 -168Q76 -84 64 60Q58 136 34 160H-34Q-58 136 -64 60Q-76 -84 0 -168Z', BROWN) + shape('M0 -132Q56 -62 47 58Q43 118 25 138H-25Q-43 118 -47 58Q-56 -62 0 -132Z', CREAM) + box(-52, -40, 104, 18, BROWN) + box(-50, 34, 100, 18, BROWN)}</g>`;
    },
  },
  { // the airship
    new: () => ({ x: 0, way: 0 }),
    step(g, v, dt) { g.x = mix(g.x, (v - .5) * 210, 1 - Math.exp(-dt * 3)); g.way += dt; },
    draw(g, v) {
      const tilt = (v - .5) * 30, clouds = [0, 1, 2, 3].map(i => ({ i, u: (g.way * .2 + i * .25) % 1 })).sort((a, b) => a.u - b.u);
      return sky + shape('M-100 480V390L20 300L96 362L210 262L330 372L420 310L550 400V480Z', PEACH) + shape('M-100 480V440L60 396L190 440L340 392L550 450V480Z', RUST)
        + clouds.map(({ i, u }) => { const s = .3 + 2 * u * u, k = i % 2 ? 1 : -1; return `<g transform="translate(${n(225 + k * (60 + 330 * u * u) - g.x * .5 * u)} ${n(170 + (i % 3 - 1) * 110 * u)}) scale(${s.toFixed(2)})" opacity="${clamp(Math.min(u * 5, (1 - u) * 6)).toFixed(2)}">${line('M-30 0H30M-10 -13H18', CREAM, 15)}</g>`; }).join('')
        + `<g transform="translate(${n(225 + g.x * .62)} 190) rotate(${n(tilt)})">${shape('M-118 -24L-158 -52V52L-118 24ZM118 -24L158 -52V52L118 24ZM-16 -70L-24 -118H24L16 -70Z', BROWN) + line('M-36 70L-30 104M36 70L30 104', INK, 6) + box(-54, 98, 108, 40, INK, 12) + many(3, i => box(-38 + i * 28, 109, 20, 14, GOLD)) + `<ellipse rx="140" ry="82" fill="${HOT}"/><ellipse rx="88" ry="82" fill="#f28c28"/><ellipse rx="32" ry="82" fill="${GOLD}"/>`}</g>`;
    },
  },
  { // the claw machine
    new: () => ({ x: 0, y: 0, has: false, drop: -1, got: 0 }),
    step(g, v, dt) {
      const shut = v > .55;
      if (g.drop >= 0) { g.drop += dt / .4; if (g.drop >= 1) { g.drop = -1; g.got = Math.min(4, g.got + 1); } }
      if (shut && !g.has && g.drop < 0 && g.y > .96 && g.x < .05) g.has = true;
      if (!shut && g.has) { g.has = false; if (g.x > .6) { g.drop = 0; g.from = [g.x, g.y]; } }
      if (g.has) { if (g.y > .02) g.y = Math.max(0, g.y - dt / .7); else g.x = Math.min(1, g.x + dt / .8); } else if (!shut) { if (g.x > 0) g.x = Math.max(0, g.x - dt / .45); else g.y = Math.min(1, g.y + dt / .5); }
    },
    draw(g, v) {
      const X = 130 + 190 * g.x, Y = 126 + 92 * g.y, o = 26 * (1 - v), bear = (x, y, c) => ball(x - 23, y - 26, 14, c) + ball(x + 23, y - 26, 14, c) + ball(x, y, 35, c) + ball(x, y + 11, 14, CREAM) + ball(x - 13, y - 7, 4, INK) + ball(x + 13, y - 7, 4, INK), [fx, fy] = g.from || [1, 0];
      return sky + box(24, 62, 402, 278, CREAM) + box(12, 62, 426, 30, BROWN) + box(24, 92, 14, 248, BROWN) + box(412, 92, 14, 248, BROWN) + bear(206, 306, PEACH) + (g.has || g.drop >= 0 || g.y < .3 && g.x > .05 ? '' : bear(130, 304, GOLD)) + (g.has ? bear(X, Y + 90, GOLD) : '') + (g.drop >= 0 ? bear(130 + 190 * fx, mix(126 + 92 * fy + 90, 400, g.drop * g.drop), GOLD) : '')
        + box(252, 262, 10, 80, BROWN) + line(`M${n(X)} 92V${n(Y)}`, INK, 7) + box(X - 24, Y - 8, 48, 24, HOT, 6) + [-1, 1].map(s => line(`M${n(X + s * 14)} ${n(Y + 14)}L${n(X + s * (42 + o))} ${n(Y + 50)}L${n(X + s * (30 + o))} ${n(Y + 98)}`, HOT, 12)).join('')
        + box(0, 340, 450, 140, RUST) + many(3, i => box(0, 366 + i * 44, 450, 20, PEACH)) + box(272, 340, 130, 78, INK, 0);
    },
  },
];

/* ---- The table and the person, seen from above. The person sits at y 415 of a table with its middle at 0,0 ---- */
const R = 330, FAR = 212, BIG = 1.3, seg = i => `rotate(${-60 * i})`;
const top = ball(0, 0, R, '#dededb') + many(6, i => { const a = (i * 60 + 30) * TAU / 360; return line(`M${n(sin(a) * 40)} ${n(cos(a) * 40)}L${n(sin(a) * (R + 6))} ${n(cos(a) * (R + 6))}`, '#efefed', 7); }) + ball(0, 0, 46, '#efefed');
/* From the shoulder to the hand by way of an elbow that points outward */
const arm = (s, [hx, hy]) => { const x = s * 62, y = 428, dx = hx - x, dy = hy - y, d = Math.hypot(dx, dy) || 1, l = Math.max(78, d * .56), h = Math.sqrt(l * l - d * d / 4); return line(`M${x} ${y}L${n((x + hx) / 2 - s * dy / d * h)} ${n((y + hy) / 2 + s * dx / d * h)}L${n(hx)} ${n(hy)}`, INK, 21) + ball(hx, hy, 16, INK); };
const REST = [[-92, 304], [92, 304]];
/* Wide: the person on the left, the game on the right. Tall, on a phone or tablet: the person below, the game above */
const WIDE = { view: '0 0 900 480', place: 'translate(470 240) rotate(90)', world: 'translate(450 0)', clip: u => [900 - 450 * u, 0, 450 * u, 480], edge: u => `M${n(900 - 450 * u)} 0V480`, real: [24, 40], game: [474, 40] };
const TALL = { view: '0 0 450 760', place: 'translate(225 366) scale(.86)', world: 'translate(45 0) scale(.8)', clip: u => [0, 0, 450, 384 * u], edge: u => `M0 ${n(384 * u)}H450`, real: [16, 744], game: [16, 34] };

export const wireTable = root => {
  const all = q => [...root.querySelectorAll(q)], el = Object.fromEntries(all('[data-e]').map(e => [e.dataset.e, e])), svg = el.stage;
  const hold = root.querySelector('.rl-hold'), words = hold.dataset.words.split('|'), picks = all('[data-tool]'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches, narrow = matchMedia('(max-width: 1100px)');
  let i = 0, t = calm ? PLAY : 0, v = calm ? .6 : 0, g = GAMES[0].new(), hand = 0, held = calm, seen = false, raf = 0, last = 0, playing = false, said = null, L = WIDE, grip = null;
  el.disc.innerHTML = top + many(6, k => `<g transform="${seg(k)} translate(0 ${FAR}) scale(${BIG})" data-t="${k}">${TOOLS[k].draw(0)}</g>`);
  const tools = all('[data-t]');
  const lay = () => { L = narrow.matches ? TALL : WIDE; svg.setAttribute('viewBox', L.view); el.place.setAttribute('transform', L.place); el.world.setAttribute('transform', L.world); for (const k of ['real', 'game']) { el[k].setAttribute('x', L[k][0]); el[k].setAttribute('y', L[k][1]); } draw(0); };
  const say = s => { if (s !== said) el.does.textContent = said = s; };
  const start = k => { tools[i].innerHTML = TOOLS[i].draw(k === i ? v : 0); i = k; g = GAMES[k].new(); picks.forEach((b, j) => { b.setAttribute('aria-pressed', j === k); b.style.removeProperty('--p'); }); tools.forEach((e, j) => { e.style.opacity = j === k ? 1 : .42; }); };
  const draw = dt => {
    const inGame = t >= PLAY && t < PLAYED;
    if (!hand && !(held && !dt)) v = inGame ? TOOLS[i].auto(t - PLAY) : i === 3 || i === 4 ? mix(v, .5, .12) : i === 1 ? v : mix(v, 0, .2);
    if (i === 1) v = (v % 1 + 1) % 1;
    if (inGame && !playing) g = GAMES[i].new(); playing = inGame;
    if (inGame && dt) GAMES[i].step(g, v, dt);
    const on = t < PLAYED ? ramp(t, REACH, SWITCH) : 1 - ramp(t, BACK, FREE), vr = ramp(t, SWITCH, PLAY) - ramp(t, PLAYED, BACK), turn = ramp(t, FREE, END);
    tools[i].innerHTML = TOOLS[i].draw(v); el.disc.setAttribute('transform', `rotate(${n(60 * (i + turn))})`); tools[i].style.opacity = 1 - .58 * turn; tools[(i + 1) % 6].style.opacity = .42 + .58 * turn;
    el.arms.innerHTML = TOOLS[i].hands(v).map((h, k) => { const r = REST[k], to = h ? [h[0] * BIG, h[1] * BIG + FAR] : r; return arm(k ? 1 : -1, [mix(r[0], to[0], on), mix(r[1], to[1], on)]); }).join('');
    el.lens.setAttribute('fill', vr > .5 ? HOT : PART);
    const [x, y, w, h] = L.clip(vr); for (const [k, q] of [['x', x], ['y', y], ['width', w], ['height', h]]) el.clip.setAttribute(k, n(q)); el.edge.setAttribute('d', L.edge(vr)); el.edge.style.opacity = vr > .002 ? 1 : 0;
    if (vr > .002) el.scene.innerHTML = GAMES[i].draw(g, v);
    picks[i].style.setProperty('--p', hand ? 1 : clamp(t / END)); say(t >= SWITCH && t < PLAYED ? picks[i].dataset.does : el.does.dataset.look);
  };
  const step = at => {
    raf = 0; if (!root.isConnected || !seen) return; const dt = Math.min(.05, (at - last) / 1000); last = at;
    if (hand) { if (!grip) hand = Math.max(0, hand - dt); if (!hand && !held) t = PLAY; } else if (!held) { t += dt; if (t >= END) { t = 0; start((i + 1) % 6); } }
    draw(dt); if (!held || hand) raf = requestAnimationFrame(step);
  };
  const run = () => { root.classList.toggle('held', held); hold.setAttribute('aria-label', words[+held]); if (seen && (!held || hand) && !raf) { last = performance.now(); raf = requestAnimationFrame(step); } };
  const move = d => { if (t < PLAY || t >= PLAYED) t = PLAY; hand = 2.5; v = i === 1 ? v + d * .5 : clamp(v + d); run(); };
  hold.addEventListener('click', () => { held = !held; hand = 0; run(); });
  picks.forEach((b, k) => b.addEventListener('click', () => { hand = 0; start(k); t = PLAY - .01; playing = false; if (held) { t = PLAY; v = k === 1 ? 0 : .6; } draw(0); run(); }));
  /* Drag anywhere in the picture: toward the person pulls, away from the person pushes; sideways turns */
  svg.addEventListener('pointerdown', e => { if (e.button) return; grip = [e.clientX, e.clientY]; svg.setPointerCapture(e.pointerId); });
  svg.addEventListener('pointermove', e => { if (!grip) return; const k = svg.clientWidth / (L === WIDE ? 900 : 450) * 150, dx = (e.clientX - grip[0]) / k, dy = (e.clientY - grip[1]) / k; grip = [e.clientX, e.clientY]; move(L === WIDE ? (i === 2 || i === 4 ? -dx - dy : -dx + dy * .3) : (i === 2 || i === 4 ? -dx : dy - dx)); });
  for (const k of ['pointerup', 'pointercancel']) svg.addEventListener(k, () => { grip = null; });
  svg.addEventListener('keydown', e => { const d = { ArrowLeft: 1, ArrowDown: 1, ArrowRight: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); move(d * .12); } });
  narrow.addEventListener('change', lay); start(0); lay(); run();
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); }, { threshold: .2 }).observe(root);
};

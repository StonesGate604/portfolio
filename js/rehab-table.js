/* The VR Rehab Table at work, flat and from above. Left: the person, the table, the tool. Right: what the headset shows.
   One round: see the real table, put the hands on the tool, play the game, see the table again and turn it to the next tool.
   Grey and wood are real, warm colours are virtual, the orange line is the border, green is the touch pad.
   Every frame is drawn from the time t, the place of the tool v (0 to 1) and the small state g of the game. */
const TAU = Math.PI * 2, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = u => { u = clamp(u); return u * u * (3 - 2 * u); };
const ramp = (t, a, b) => ease((t - a) / (b - a)), mix = (a, b, u) => a + (b - a) * u, n = v => v.toFixed(1), sin = Math.sin, cos = Math.cos;
const many = (k, f) => [...Array(k)].map((_, i) => f(i)).join('');

/* When each step of a round begins, in seconds */
const REACH = 1.3, SWITCH = 2, PLAY = 2.6, PLAYED = 9, BACK = 9.5, FREE = 10.1, END = 11.6;

const line = (d, c, w, more = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
const shape = (d, c) => `<path d="${d}" fill="${c}"/>`;
const box = (x, y, w, h, c, r = 0) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}" fill="${c}"/>`;
const ball = (x, y, r, c) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${c}"/>`;
const WHITE = '#fff', SHADE = '#d9d9d6', MID = '#a9a9a6', DARK = '#4a4a4a', PAD = '#58b947', BRASS = '#b9934a';

/* ---- The six tools. The person sits below, so y grows toward them; 0,0 is the middle of the segment. ----
   draw(v) is the tool, hands(v) where the left and the right hand hold it, auto(u) how it moves by itself. */
const TOOLS = [
  { // sliding track, for the elbow
    draw: v => { const y = mix(-30, 26, v); return box(-29, -62, 58, 130, SHADE, 3) + box(-25, -58, 50, 122, WHITE, 2) + line(`M0 -54${many(12, i => `L${i % 2 ? 7 : -7} ${n(-52 + (y + 46) * (i + .5) / 12)}`)}L0 ${n(y - 6)}`, MID, 2) + box(-35, y - 14, 70, 30, SHADE, 3) + box(-33, y - 14, 66, 26, WHITE, 3) + line(`M-24 ${n(y + 20)}V${n(y - 2)}H24V${n(y + 20)}`, SHADE, 7) + line(`M-26 ${n(y + 20)}H26`, PAD, 13); },
    hands: v => [null, [6, mix(-30, 26, v) + 22]],
    auto: u => { u %= 2.1; return ramp(u, .1, 1.15) - clamp((u - 1.4) / .14); },
  },
  { // two cranks, for both arms
    draw: v => { const y = 34 * cos(v * TAU * 2), end = s => `${s * 34} ${n(s * y - 8)}`; return line('M-42 -52H42M0 -52V44M-30 48H30', SHADE, 15) + line('M-42 -54H42M0 -54V42M-30 46H30', WHITE, 11) + line('M-34 -8H34', MID, 7) + box(-17, -26, 34, 36, SHADE, 4) + box(-17, -28, 34, 34, MID, 4) + [-1, 1].map(s => line(`M${s * 34} -8L${end(s)}`, SHADE, 9) + line(`M${s * 38} ${n(s * y - 8)}H${s * 72}`, PAD, 14)).join(''); },
    hands: v => { const y = 34 * cos(v * TAU * 2); return [[-58, -y - 8], [58, y - 8]]; },
    auto: u => u * .42,
  },
  { // doorknob with a spring, for the forearm
    draw: v => { const a = mix(-1.1, 1.1, v); return ball(0, 6, 34, SHADE) + ball(0, 4, 32, WHITE) + shape('M-22 28L-9 -22H9L22 28Z', '#ececea') + box(-10, -62, 20, 52, BRASS, 3) + box(-6, -70, 12, 12, '#94733a', 2) + box(-9, -12, 18, 22, SHADE) + `<ellipse cx="0" cy="34" rx="29" ry="27" fill="${SHADE}"/><ellipse cx="0" cy="32" rx="28" ry="26" fill="${PAD}"/>` + line(`M${n(sin(a) * 23)} ${n(33 - 15 * cos(a))}V${n(33 + 12 * cos(a))}`, WHITE, 5) + line('M-40 50A44 44 0 0 1 -40 12', MID, 2.5) + line('M40 50A44 44 0 0 0 40 12', MID, 2.5) + ball(a > 0 ? 40 : -40, mix(50, 12, Math.abs(a) / 1.1), 4, DARK); },
    hands: () => [null, [0, 50]],
    auto: u => { u %= 1.9; return ramp(u, .1, .7) - ramp(u, .95, 1.35); },
  },
  { // a rope through a board, for pulling with one arm and then the other
    draw: v => { const l = mix(6, 46, 1 - v), r = mix(6, 46, v); return line(`M-28 ${n(l)}V-36Q-28 -56 0 -58Q28 -56 28 -36V${n(r)}`, '#b4432e', 4) + ball(0, -50, 15, SHADE) + ball(0, -52, 14, WHITE) + ball(0, -52, 7, BRASS) + box(-60, -18, 120, 12, SHADE, 2) + box(-60, -20, 120, 10, WHITE, 2) + many(9, i => ball(-48 + i * 12, -15, 1.8, MID)) + [[-28, l], [28, r]].map(([x, y]) => line(`M${x - 15} ${n(y + 14)}L${x} ${n(y - 2)}L${x + 15} ${n(y + 14)}`, WHITE, 6) + line(`M${x - 16} ${n(y + 16)}H${x + 16}`, PAD, 12)).join(''); },
    hands: v => [[-28, mix(6, 46, 1 - v) + 18], [28, mix(6, 46, v) + 18]],
    auto: u => .5 - .5 * cos(u * TAU / 2.4),
  },
  { // a wheel, for the shoulder. It stands on the table; here it lies down so that it can be read
    draw: v => { const a = mix(-1.35, 1.35, v); return box(-8, -76, 16, 60, DARK, 2) + ball(0, 2, 58, '#c9cdce') + ball(0, 2, 50, '#eceeee') + `<g transform="translate(0 2) rotate(${n(a * 57.3)})">` + line('M0 -48V48M-41.6 -24L41.6 24M-41.6 24L41.6 -24', '#c9cdce', 4) + ball(0, 38, 13, PAD) + '</g>' + ball(0, 2, 11, WHITE); },
    hands: v => { const a = mix(-1.35, 1.35, v); return [null, [-38 * sin(a), 2 + 38 * cos(a)]]; },
    auto: u => .5 + .5 * sin(u * TAU / 3.6),
  },
  { // grip strengthener, for the hand
    draw: v => { const s = 1 - .26 * v; return box(-11, -66, 22, 44, SHADE, 3) + box(-10, -66, 20, 42, WHITE, 3) + `<g transform="translate(0 8) scale(${s.toFixed(3)} 1)">` + line('M22 -30C38 -8 34 26 14 38C-6 48 -30 34 -28 12C-27 -8 -20 -30 -4 -38C8 -42 16 -38 22 -30Z', '#e58fa6', 17) + many(4, i => ball(-31 + (i % 3 ? 0 : 5), -22 + i * 16, 7, '#e58fa6')) + line('M31 -14C35 4 31 22 20 32', PAD, 10) + '</g>'; },
    hands: v => [null, [mix(24, 16, v), 26]],
    auto: u => { u %= 4.6; return ramp(u, 1.1, 1.6) - ramp(u, 3.7, 3.95); },
  },
];

/* ---- The town behind every game ---- */
const house = (x, y, w, h, c) => box(x, y - h, w, h, c) + many(Math.max(1, w / 34 | 0), i => box(x + 10 + i * 34, y - h * .62, 14, 20, '#fff6e0')) + shape(`M${x - 16} ${y - h + 4}Q${x + 4} ${y - h - 4} ${x + 12} ${y - h - 24}H${x + w - 12}Q${x + w - 4} ${y - h - 4} ${x + w + 16} ${y - h + 4}Z`, '#b8431d');
const sky = box(0, 0, 540, 400, '#fff1e7') + ball(432, 70, 30, '#ffb84d') + [[90, 62, 1], [330, 44, .7]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})">${shape('M-46 14A15 15 0 0 1 -30 -10A23 23 0 0 1 12 -12A17 17 0 0 1 44 14Z', WHITE)}</g>`).join('');
const town = sky + house(-20, 236, 104, 92, '#ffc09b') + house(98, 236, 74, 62, '#ffd3b6') + house(370, 236, 76, 66, '#ffd3b6') + house(462, 236, 110, 100, '#ffc09b') + box(0, 236, 540, 164, '#ffe0cd') + line('M196 236L60 400M344 236L480 400M0 262H540M0 306H540', '#ffd0b3', 2.5);

/* ---- The six games. step(g, v, dt) moves the state, draw(g, v) returns the picture ---- */
const GAMES = [
  { // the slingshot
    new: () => ({ fly: -1, ring: 0, was: 0, top: 0 }),
    step(g, v, dt) { g.top = v > g.was ? v : g.top; if (g.fly < 0 && g.top > .5 && v < g.top - .25) { g.fly = 0; g.top = 0; } g.was = v; if (g.fly >= 0 && (g.fly += dt / .38) >= 1) { g.fly = -1; g.ring = 1; } g.ring = Math.max(0, g.ring - dt / .6); },
    draw(g, v) {
      const y = 226 + 82 * v, away = g.fly >= 0, u = clamp(g.fly);
      return town + box(262, 180, 16, 60, '#5c4a48') + ball(270, 128, 70, '#5c4a48') + ball(270, 128, 54, '#7db9cf') + ball(270, 128, 37, '#dc3f22') + ball(270, 128, 18, '#ffb84d') + (g.ring ? `<circle cx="270" cy="128" r="${n(20 + 70 * (1 - g.ring))}" fill="none" stroke="#e05b32" stroke-width="5" opacity="${g.ring.toFixed(2)}"/>` : '')
        + line('M270 410V318Q222 300 220 230M270 318Q318 300 320 230', '#e07a35', 19) + line(`M220 228L${away ? '270 236' : `256 ${n(y)}`}M320 228L${away ? '270 236' : `284 ${n(y)}`}`, '#5c4a48', 6) + (away ? ball(270, mix(230, 128, u), mix(17, 6, u), '#e05b32') : ball(270, y, 17, '#e05b32'));
    },
  },
  { // the bicycle, turned by hand
    new: () => ({ way: 0, was: null, speed: 0 }),
    step(g, v, dt) { if (g.was != null && dt) { let d = Math.abs(v - g.was); if (d > .5) d = 1 - d; g.speed = mix(g.speed, Math.min(1.6, d / dt * 1.7), .12); } g.was = v; g.way += g.speed * dt; },
    draw(g, v) {
      const far = z => 1 / z, y = 34 * cos(v * TAU * 2), put = (z, x) => [270 + x * far(z), 176 + 118 * far(z)];
      const row = [...Array(7)].map((_, i) => 7.6 - ((g.way * 1.6 + i * 1.05) % 7.35)).sort((a, b) => b - a);
      return sky + box(0, 176, 540, 224, '#ffd3b6') + shape('M262 176H278L620 400H-80Z', '#ffe9dc')
        + row.map(z => { const s = far(z), [x1, y1] = put(z, 0), w = 9 * s, h = 22 * s; return shape(`M${n(x1 - w)} ${n(y1)}H${n(x1 + w)}L${n(x1 + w * 1.25)} ${n(y1 + h)}H${n(x1 - w * 1.25)}Z`, '#ffc09b') + [-1, 1].map(k => { const [x, yy] = put(z, k * 330); return `<g transform="translate(${n(x)} ${n(yy)}) scale(${(s * 1.5).toFixed(3)})" opacity="${clamp((7.4 - z) * 1.5).toFixed(2)}">${house(-55, 0, 110, 96, z * 7 % 2 > 1 ? '#ffc09b' : '#f7ab80')}</g>`; }).join(''); }).join('')
        + line(`M${270 - 40} 300L${270 - 74} ${n(300 - y * .8)}M${270 + 40} 300L${270 + 74} ${n(300 + y * .8)}`, WHITE, 11) + line(`M196 ${n(300 - y * .8)}H136M344 ${n(300 + y * .8)}H404`, '#f28c28', 22) + line('M232 300H308', WHITE, 11) + shape('M236 276H304V310Q300 334 270 340Q240 334 236 310Z', '#5c4a48') + box(262, 338, 16, 70, WHITE);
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
      const pin = (y, more = '') => `<g transform="translate(${n(270 + (g.lost ? 60 * (1 - g.lost) : 0))} ${n(y)})" ${more}>${line('M0 0V34', '#5c4a48', 5) + ball(0, 38, 8, '#e05b32')}</g>`;
      return town + shape('M130 94Q168 84 184 54H356Q372 84 410 94Z', '#5c4a48') + box(160, 94, 12, 150, '#b8431d') + box(368, 94, 12, 150, '#b8431d') + box(172, 94, 196, 150, '#fff6e0') + box(262, 150, 16, 150, '#5c4a48')
        + `<g transform="translate(270 158) rotate(${n(g.turn)})">${g.stuck.map(a => `<g transform="rotate(${n(a)})">${line('M0 40V74', '#5c4a48', 5) + ball(0, 78, 8, '#e05b32')}</g>`).join('') + ball(0, 0, 52, '#f28c28') + ball(0, 0, 34, '#ffb84d') + ball(0, 0, 13, '#fff6e0')}</g>`
        + (g.fly >= 0 ? pin(mix(270, 198, g.fly)) : g.lost ? pin(mix(300, 200, g.lost), `opacity="${g.lost.toFixed(2)}"`) : '') + box(66, 318, 408, 24, '#e07a35', 3) + box(96, 342, 18, 70, '#b8431d') + box(426, 342, 18, 70, '#b8431d') + box(226, 278, 88, 42, '#5c4a48', 4)
        + `<g transform="translate(270 298) rotate(${n(mix(-60, 60, v))})">${ball(0, 0, 17, '#fff6e0') + line('M0 -5V-12', '#e05b32', 6)}</g>`;
    },
  },
  { // the boat
    new: () => ({ way: 0, was: .5, x: 0 }),
    step(g, v, dt) { const d = v - g.was; g.was = v; g.way += Math.abs(d) * 90 + 16 * dt; g.x = mix(g.x, (v - .5) * 26, .06); },
    draw(g, v) {
      const wave = (x, i) => { const y = (i * 67 + g.way) % 470 - 40; return line(`M${x} ${n(y)}q14 -9 28 0t28 0`, '#fff6e0', 5); }, oar = (s, u) => `<g transform="translate(${s * 40} 34) rotate(${n(s * mix(-34, 30, u))})">${line(`M${s * -14} 0H${s * 118}`, '#5c4a48', 7) + line(`M${s * 104} 0H${s * 134}`, '#e05b32', 20)}</g>`;
      return box(0, 0, 540, 400, '#8cc3d4') + many(7, i => wave([84, 384, 210, 440, 130, 330, 40][i], i)) + shape('M0 0H56Q28 110 50 210T34 400H0Z', '#ffd3b6') + shape('M540 0H492Q512 120 486 220T508 400H540Z', '#ffd3b6')
        + many(4, i => { const y = (i * 150 + g.way) % 600 - 90; return (i % 2 ? ball(20, y, 24, '#f28c28') + ball(20, y, 11, '#ffb84d') : ball(522, y, 24, '#e07a35') + ball(522, y, 11, '#ffb84d')); })
        + `<g transform="translate(${n(270 + g.x)} 206) rotate(${n(g.x * .35)})">${oar(-1, 1 - v) + oar(1, v) + shape('M0 -120Q56 -60 48 40Q44 100 26 118H-26Q-44 100 -48 40Q-56 -60 0 -120Z', '#b8431d') + shape('M0 -96Q42 -46 36 38Q33 84 20 102H-20Q-33 84 -36 38Q-42 -46 0 -96Z', '#ffc09b') + box(-38, -30, 76, 13, '#b8431d') + box(-36, 24, 72, 15, '#b8431d')}</g>`;
    },
  },
  { // the airship
    new: () => ({ x: 0, way: 0 }),
    step(g, v, dt) { g.x = mix(g.x, (v - .5) * 210, 1 - Math.exp(-dt * 3)); g.way += dt; },
    draw(g, v) {
      const tilt = (v - .5) * 34, clouds = [...Array(5)].map((_, i) => ({ i, u: ((g.way * .24 + i * .2) % 1) })).sort((a, b) => a.u - b.u);
      return box(0, 0, 540, 400, '#fff1e7') + ball(432, 84, 34, '#ffb84d') + many(7, i => house(-10 + i * 82, 400, 62, 34 + i * 29 % 38, i % 2 ? '#ffc09b' : '#ffd3b6'))
        + clouds.map(({ i, u }) => { const s = .25 + 1.7 * u * u, side = i % 2 ? 1 : -1; return `<g transform="translate(${n(270 + side * (50 + 330 * u * u) - g.x * .5 * u)} ${n(150 + (i % 3 - 1) * 90 * u)}) scale(${s.toFixed(2)})" opacity="${clamp(Math.min(u * 5, (1 - u) * 6)).toFixed(2)}">${shape('M-46 14A15 15 0 0 1 -30 -10A23 23 0 0 1 12 -12A17 17 0 0 1 44 14Z', WHITE)}</g>`; }).join('')
        + `<g transform="translate(${n(270 + g.x)} 178) rotate(${n(tilt)})">${shape('M-112 -26L-138 -44V44L-112 26ZM112 -26L138 -44V44L112 26ZM-14 -60L-20 -98H20L14 -60Z', '#b8431d') + line('M-30 58L-26 84M30 58L26 84', '#5c4a48', 5) + box(-44, 80, 88, 34, '#5c4a48', 10) + box(-32, 88, 64, 12, '#ffb84d', 3) + `<ellipse rx="120" ry="66" fill="#e05b32"/><ellipse rx="78" ry="66" fill="#f28c28"/><ellipse rx="30" ry="66" fill="#ffb84d"/>`}</g>`;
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
      const X = 226 + 92 * g.x, Y = 112 + 74 * g.y, o = 17 * (1 - v), bear = (x, y, c = '#e07a35') => ball(x - 11, y - 13, 7, c) + ball(x + 11, y - 13, 7, c) + ball(x, y, 17, c) + ball(x, y + 5, 7, '#ffe0cd') + ball(x - 6, y - 4, 2.2, '#5c4a48') + ball(x + 6, y - 4, 2.2, '#5c4a48');
      const [fx, fy] = g.from || [1, 0];
      return town + box(170, 22, 200, 52, '#e05b32', 5) + box(178, 74, 184, 176, '#d6edf2') + box(170, 74, 10, 180, '#b8431d') + box(360, 74, 10, 180, '#b8431d') + line('M182 84H358', '#5c4a48', 5) + bear(258, 234, '#c98a5c') + bear(200, 236, '#f28c28') + (g.has || g.drop >= 0 || g.y < .3 && g.x > .05 ? '' : bear(226, 226)) + box(292, 206, 5, 46, '#b8431d')
        + (g.has ? bear(X, Y + 40) : '') + (g.drop >= 0 ? bear(226 + 92 * fx, mix(112 + 74 * fy + 40, 250, g.drop * g.drop)) : '') + line(`M${n(X)} 84V${n(Y)}`, '#5c4a48', 4) + box(X - 12, Y - 6, 24, 14, '#5c4a48', 4) + [-1, 1].map(s => line(`M${n(X + s * 6)} ${n(Y + 8)}L${n(X + s * (19 + o))} ${n(Y + 24)}L${n(X + s * (13 + o))} ${n(Y + 46)}`, '#5c4a48', 6)).join('')
        + box(166, 250, 208, 150, '#fff6e0') + many(4, i => box(166, 264 + i * 36, 208, 17, '#e05b32')) + box(292, 286, 60, 46, '#5c4a48', 4) + many(g.got, i => `<g transform="translate(${422 + i % 2 * 48} ${344 - (i > 1 ? 36 : 0)})">${bear(0, 0)}</g>`);
    },
  },
];

/* ---- The table and the person ---- */
const R = 270, seg = i => `rotate(${-60 * i})`;
const wood = ball(0, 0, R, '#ecc594') + many(6, i => { const a = (i * 60 + 30) * TAU / 360, x = sin(a), y = cos(a); return line(`M${n(x * 38)} ${n(y * 38)}L${n(x * R)} ${n(y * R)}`, '#b98c56', 3.5); }) + many(6, i => `<g transform="${seg(i)}">${line('M-60 150H60M-78 218H78M-34 96H34', '#e0b57f', 2)}</g>`) + ball(0, 0, 38, '#b98c56') + ball(0, 4, 34, '#f8f8f8');
/* From the shoulder to the hand by way of an elbow that points outward */
const arm = (s, [hx, hy]) => { const x = s * 66, y = 372, dx = hx - x, dy = hy - y, d = Math.hypot(dx, dy), l = Math.max(112, d / 2 + 1), h = Math.sqrt(l * l - d * d / 4), ex = (x + hx) / 2 - s * dy / d * h, ey = (y + hy) / 2 + s * dx / d * h; return line(`M${x} ${y}L${n(ex)} ${n(ey)}L${n(hx)} ${n(hy)}`, '#6b6b6b', 30) + line(`M${n(mix(ex, hx, .72))} ${n(mix(ey, hy, .72))}L${n(hx)} ${n(hy)}`, '#e9b795', 21) + ball(hx, hy, 15, '#e9b795') + many(4, i => line(`M${n(hx - 10.5 + i * 7)} ${n(hy - 6)}v-9`, '#e9b795', 7)) + line(`M${n(hx - 7)} ${n(hy - 12)}v7M${n(hx)} ${n(hy - 12)}v7M${n(hx + 7)} ${n(hy - 12)}v7`, '#c98f69', 1.5); };
const REST = [[-104, 262], [104, 262]];

export const wireTable = box => {
  const $ = q => box.querySelector(q), all = q => [...box.querySelectorAll(q)], el = Object.fromEntries(all('[data-e]').map(e => [e.dataset.e, e]));
  const range = $('input'), hold = $('.rl-hold'), words = hold.dataset.words.split('|'), picks = all('[data-tool]'), steps = all('.rt-steps li'), saw = el.saw.dataset.words.split('|');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i = 0, t = calm ? PLAY : 0, v = calm ? .6 : 0, g = GAMES[0].new(), hand = 0, held = calm, seen = false, raf = 0, last = 0, now = -1, playing = false;
  el.disc.innerHTML = wood + many(6, k => `<g transform="${seg(k)}"><g transform="translate(0 176)" data-t="${k}">${TOOLS[k].draw(0)}</g></g>`);
  const tools = all('[data-t]');
  const start = k => { tools[i].innerHTML = TOOLS[i].draw(k === i ? v : 0); i = k; g = GAMES[k].new(); picks.forEach((b, j) => b.setAttribute('aria-pressed', j === k)); el.does.textContent = picks[k].dataset.does; tools.forEach((e, j) => { e.style.opacity = j === k ? 1 : .5; }); };
  const draw = dt => {
    const auto = !hand && !(held && !dt), inGame = t >= PLAY && t < PLAYED;
    if (auto) v = inGame ? TOOLS[i].auto(t - PLAY) : i === 3 || i === 4 ? mix(v, .5, .12) : i === 1 ? v : mix(v, 0, .2);
    if (i === 1) v %= 1;
    if (inGame && !playing) g = GAMES[i].new(); playing = inGame;
    if (inGame && dt) GAMES[i].step(g, v, dt);
    const on = t < PLAYED ? ramp(t, REACH, SWITCH) : 1 - ramp(t, BACK, FREE), vr = ramp(t, SWITCH, PLAY) - ramp(t, PLAYED, BACK), turn = ramp(t, FREE, END);
    tools[i].innerHTML = TOOLS[i].draw(v); el.disc.setAttribute('transform', `rotate(${n(60 * (i + turn))})`);
    el.arms.innerHTML = TOOLS[i].hands(v).map((h, k) => { const r = REST[k], to = h ? [h[0], h[1] + 176] : r; return arm(k ? 1 : -1, [mix(r[0], to[0], on), mix(r[1], to[1], on)]); }).join('');
    el.lens.setAttribute('fill', vr > .5 ? '#f28c28' : '#cfd3d4');
    const x = 540 * vr; el.wipe.setAttribute('width', n(x)); el.edge.setAttribute('transform', `translate(${n(x)} 0)`); el.edge.style.opacity = vr > .01 && vr < .99 ? 1 : 0;
    if (vr > .005) el.game.innerHTML = GAMES[i].draw(g, v);
    if (!hand) range.value = v;
    const s = t < REACH ? 0 : t < SWITCH ? 1 : t < PLAYED ? 2 : 3; if (s !== now) { now = s; steps.forEach((l, j) => { l.classList.toggle('on', j === s); }); el.saw.textContent = saw[s === 2 ? 1 : 0]; }
  };
  const step = at => {
    raf = 0; if (!box.isConnected || !seen) return; const dt = Math.min(.05, (at - last) / 1000); last = at;
    if (hand) { hand = Math.max(0, hand - dt); if (!hand && !held) t = PLAY; } else if (!held) { t += dt; if (t >= END) { t = 0; start((i + 1) % 6); } }
    draw(dt); if (!held || hand) raf = requestAnimationFrame(step);
  };
  const run = () => { box.classList.toggle('held', held); hold.setAttribute('aria-label', words[+held]); if (seen && (!held || hand) && !raf) { last = performance.now(); raf = requestAnimationFrame(step); } };
  hold.addEventListener('click', () => { held = !held; hand = 0; run(); });
  range.addEventListener('input', () => { if (t < PLAY || t >= PLAYED) t = PLAY; hand = 3; v = +range.value; run(); });
  picks.forEach((b, k) => b.addEventListener('click', () => { hand = 0; start(k); t = PLAY - .01; playing = false; if (held) { t = PLAY; v = k === 1 ? 0 : .6; } draw(0); run(); }));
  start(0); draw(0); run();
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); }, { threshold: .2 }).observe(box);
};

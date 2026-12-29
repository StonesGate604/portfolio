/* The moving diagrams of Realinker, flat. Each one is a loop: draw(t) sets the whole picture for one moment, so it can stop anywhere.
   They run only while they can be seen. With reduced motion they stand still at the moment that says most, and the button plays them. */
const at = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
const ease = u => u * u * (3 - 2 * u), snap = u => 1 - (1 - u) ** 3 * (1 - 2.2 * u);   // snap goes a little too far, then settles
const go = (t, a, b, from, to) => from + (to - from) * ease(at(t, a, b)), walkTo = (t, a, b, from, to) => from + (to - from) * at(t, a, b), hump = (t, a, b, c, d) => ease(at(t, a, b)) - ease(at(t, c, d));
const n = v => v.toFixed(2), rad = Math.PI / 180, between = (t, ...list) => list.some(([a, b]) => t > a && t < b);

/* A flat flame standing on 0,0: w half its width, h its height, tongues that lick upward */
const flame = (t, w, h, seed = 0) => {
  const k = i => Math.sin(t * (7 + i) + i * 2.1 + seed);
  return `M${n(-w * .5)} 0C${n(-w * 1.15)} ${n(-h * .2)} ${n(-w)} ${n(-h * .4)} ${n(-w * (.92 + .1 * k(1)))} ${n(-h * (.58 + .07 * k(2)))}Q${n(-w * .6)} ${n(-h * .42)} ${n(-w * .46)} ${n(-h * .36)}Q${n(-w * .4)} ${n(-h * .8)} ${n(w * .12 * k(3))} ${n(-h * (1 + .07 * k(4)))}Q${n(w * .36)} ${n(-h * .66)} ${n(w * .42)} ${n(-h * .42)}Q${n(w * .62)} ${n(-h * .5)} ${n(w * (.84 + .1 * k(5)))} ${n(-h * (.7 + .07 * k(1)))}C${n(w * 1.05)} ${n(-h * .36)} ${n(w * 1.1)} ${n(-h * .16)} ${n(w * .5)} 0Z`;
};
/* The fire around the sword: tongues along both edges that bend back toward the tip */
const blaze = (t, w, grow) => {
  const side = s => [...Array(5)].map((_, i) => { const y = s < 0 ? 200 - i * 44 : 24 + i * 44, up = s < 0 ? -1 : 1, out = w + (13 + 9 * Math.sin(t * 9 + i * 1.9 + s)) * grow; return s < 0 ? `Q${n(-w - 6)} ${y - 12} ${n(-out - 8)} ${n(y - 62)}Q${n(-w - 2)} ${y - 40} ${n(-w)} ${y - 44}` : `Q${n(w + 2)} ${y - 4} ${n(out + 8)} ${n(y - 18)}Q${n(w + 6)} ${n(y + 30)} ${n(w)} ${y + 44}`; }).join('');
  return `M${-w} 200${side(-1)}Q${n(-w * .5)} ${n(-30 - 30 * grow)} ${n(5 * Math.sin(t * 8))} ${n(-34 - 34 * grow - 6 * Math.sin(t * 11))}Q${n(w * .7)} -20 ${w} 24${side(1)}Q${w} 232 0 236Q${-w} 232 ${-w} 200Z`;
};

const parts = box => {
  const el = Object.fromEntries([...box.querySelectorAll('[data-e]')].map(e => [e.dataset.e, e]));
  return {
    el, put: (e, x, y, more = '') => el[e].setAttribute('transform', `translate(${n(x)} ${n(y)})${more}`), show: (e, v) => { el[e].style.opacity = n(v); }, path: (e, d) => el[e].setAttribute('d', d), set: (e, k, v) => el[e].setAttribute(k, n(v)),
    trail: (e, v) => { el[e].style.strokeDasharray = `${v.toFixed(4)} 2`; el[e].style.opacity = v > .001 ? 1 : 0; },
    /* A walking figure with its feet at x, y. `far` is the way walked, so the feet fit the ground; `kneel` 0 to 1; `flip` stands it on its head */
    walk(who, x, y, { far = 0, stride = 0, dir = 1, kneel = 0, hand = null, seen = 1, flip = 1, size = 1.25 } = {}) {
      const p = far / 9 / size, leg = q => [Math.sin(q) * 27 * stride, Math.max(0, Math.cos(q)) * 42 * stride], bone = (px, py, a, l) => [px + Math.sin(a * rad) * l, py + Math.cos(a * rad) * l];
      const hip = [-1 - 5 * kneel, -23 + 5 * kneel - Math.abs(Math.cos(p)) * 1.2 * stride], neck = [hip[0] + 2 + 18 * kneel, hip[1] - 17 + 9 * kneel];
      const legs = [p, p + Math.PI].map((q, i) => {
        const [a, bend] = leg(q), stand = i ? -5 : 5, k = bone(...hip, a + stand * (1 - stride), 12), f = bone(...k, a - bend + stand * (1 - stride), 11.5);
        const K = i ? [-3, -3] : [12, -14], F = i ? [-20, -2] : [14, -1], m = (u, v) => [u[0] + (v[0] - u[0]) * kneel, u[1] + (v[1] - u[1]) * kneel];
        return [m(k, K), m(f, F)];
      });
      const sh = [neck[0], neck[1] + 2], arm = q => { const e = bone(...sh, -Math.sin(q) * 24 * stride - 8, 9); return [e, bone(...e, -Math.sin(q) * 24 * stride + 24, 9)]; };
      const [e1, h1] = arm(p), reach = hand ? [[(sh[0] + hand[0]) / 2, Math.max(sh[1], hand[1]) + 2], hand] : arm(p + Math.PI), d = c => c.map(v => v.map(n).join(' ')).join('L');
      el[`${who}-limbs`].setAttribute('d', `M${d([neck, hip, ...legs[0]])}M${d([hip, ...legs[1]])}M${d([sh, e1, h1])}M${d([sh, ...reach])}`);
      el[`${who}-head`].setAttribute('cx', n(neck[0] + 3)); el[`${who}-head`].setAttribute('cy', n(neck[1] - 10));
      el[who].setAttribute('transform', `translate(${n(x)} ${n(y)}) scale(${n(dir * size)} ${n(flip * size)})`); el[who].style.opacity = n(seen);
    },
  };
};

const dialAt = t => t < 3.8 ? go(t, .7, 3.1, 0, 1) : go(t, 4.4, 6.8, 1, 0);
const swing = (q, far) => q < 0 || q > .7 ? 0 : q < .25 ? -14 * ease(q / .25) : q < .4 ? -14 + (far + 14) * ((q - .25) / .15) ** 2 : far * (1 - ease((q - .4) / .3));
const press = (s, t, warm) => { const d = hump(t, .5, .65, .8, 1), r = 160 * ease(at(t, .75, 1.7)); s.set('press', 'r', 10 - 3 * d); s.set('wipe', 'r', r); s.set('edge', 'r', r); s.el.press.classList.toggle('lit', t > .7); };

const SCENES = {
  dial: { long: 7.4, still: 1.9, drag: x => (x - 130) / 640, find: v => { let a = .7, b = 3.1; for (let i = 0; i < 20; i++) { const m = (a + b) / 2; dialAt(m) < v ? a = m : b = m; } return a; }, draw: (t, s, free) => {
    const v = free ?? dialAt(t), x = 84 + 732 * v;
    s.set('game', 'width', x - 80); s.put('seam', x, 0); s.el.hand.setAttribute('transform', `rotate(${n(-120 + 240 * v)})`);
    for (let i = 0; i < 13; i++) s.el[`tick-${i}`].classList.toggle('lit', v > .01 && i / 12 <= v + .001);
    s.show('word-virtual', .35 + .65 * v); s.show('word-real', 1 - .65 * v);
    s.put('fire', 704, 246); s.path('fire-1', flame(t, 34, 78)); s.path('fire-2', flame(t + 1, 18, 42, 2));
  } },
  /* The two worlds share one line of ground. The player sinks through it and comes out on the other side, upside down */
  dual: { long: 9.8, still: 4.7, draw: (t, s) => {
    const x = t < 3 ? walkTo(t, 0, 2.2, 40, 318) : t < 6 ? walkTo(t, 3.9, 5.7, 318, 560) : walkTo(t, 7, 9.1, 560, 850), b = hump(t, 2.9, 3.7, 6, 6.8), moves = between(t, [0, 2.2], [3.9, 5.7], [7, 9.1]), seen = Math.min(at(t, 0, .25), 1 - at(t, 9.3, 9.7));
    const down = Math.min(1, b * 2) * 84, out = Math.min(1, (1 - b) * 2) * 84;
    s.walk('a', x, 176 + down, { far: x, stride: +moves, seen }); s.walk('b', x, 244 - out, { far: x, stride: +moves, flip: -1, seen });
    s.show('veil-a', .62 * b); s.show('veil-b', .62 * (1 - b)); s.show('stop', between(t, [1.6, 3.4]) ? 1 : .4); s.el.stop.classList.toggle('hot', between(t, [1.6, 3.4]));
    const u = t < 5 ? at(t, 2.9, 3.9) : at(t, 6, 7), r = 20 + 70 * ease(u), cx = t < 5 ? 318 : 560; s.path('ring', `M${n(cx - r)} 210a${n(r)} ${n(r)} 0 1 0 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-2 * r)} 0`); s.show('ring', u > 0 && u < 1 ? 1 - u : 0);
    s.put('to-b', 286, 0); s.show('to-b', hump(t, 3.2, 3.5, 5.4, 5.7));
    s.put('to-a', 604, -40); s.show('to-a', hump(t, 6.3, 6.6, 8.6, 8.9)); s.show('a-set', 0); s.show('b-set', 0);
  } },
  bridge: { long: 13, still: 8.05, draw: (t, s) => {
    const x = t < 3.4 ? walkTo(t, 0, 2, 40, 356) : t < 5.1 ? walkTo(t, 3.9, 4.7, 356, 270) : t < 9.8 ? walkTo(t, 5.4, 6.2, 270, 356) : walkTo(t, 10.1, 12.2, 356, 850), b = hump(t, 2.9, 3.7, 6.5, 7.2);
    const moves = between(t, [0, 2], [3.9, 4.7], [5.4, 6.2], [10.1, 12.2]), dir = t > 3.8 && t < 5.3 ? -1 : 1, kneel = hump(t, 7.2, 7.5, 9.5, 9.8), seen = Math.min(at(t, 0, .25), 1 - at(t, 12.4, 12.8)), held = t > 4.95;
    /* three blows, each lays a plank */
    const T = t - 7.5, k = Math.floor(T / .65), u = T / .65 - k, lift = T >= 0 && k < 3 ? (u < .55 ? ease(u / .55) : 1 - Math.min(1, (u - .55) / .15) ** 2) : 0;
    const hand = kneel > 0 ? [16 + 12 * kneel - 4 * lift, -30 + 12 * kneel - 26 * lift * kneel] : t > 4.7 && t < 5.05 ? [26, -54] : held && t < 9.9 ? [15, -27] : null;
    const ya = 166 + Math.min(1, b * 2) * 84, yb = 420 - 236 * (1 - ease(at(b, .3, 1))), o = { far: x, stride: +moves, dir, kneel, hand, seen };
    s.walk('a', x, ya, o); s.walk('b', x, yb, o); s.show('a-set', 0); s.show('b-set', 1);
    for (const [e, y] of [['tool-a', ya], ['tool-b', yb]]) {
      if (held && t < 9.95) { const turn = kneel * (98 - 118 * lift) + (1 - kneel) * 8; s.put(e, x + dir * hand[0] * 1.25, y + hand[1] * 1.25, ` rotate(${n(turn * dir)}) translate(0 -40)`); }
      else s.put(e, 238, 328);
      s.show(e, e === 'tool-a' ? +held * (1 - at(t, 9.7, 9.9)) : held ? 1 - at(t, 7.2, 7.4) : 1);
    }
    for (let i = 0; i < 3; i++) { const q = at(t, 7.5 + i * .65 + .36, 7.5 + i * .65 + .6); s.show(`plank-${i}`, q > 0 ? Math.min(1, q * 3) * (1 - at(t, 12.4, 12.8)) : 0); s.put(`plank-${i}`, 0, -26 * (1 - snap(q))); }
    s.show('veil-a', .62 * b); s.show('veil-b', .62 * (1 - b)); s.show('ask', hump(t, 1.9, 2.2, 2.9, 3.1)); s.show('found', hump(t, 4.6, 4.9, 6.3, 6.6)); s.show('in', hump(t, 6.6, 6.9, 9, 9.3)); s.show('done', hump(t, 9.5, 9.8, 12.3, 12.6));
  } },
  hammer: { long: 13.2, still: 1.9, draw: (t, s) => {
    const i = Math.floor(t / 4.4) % 3, q = t % 4.4, on = snap(at(q, .1, .8)) - ease(at(q, 3.5, 4.2)), rest = [[640, 300], [750, 300], [850, 300]];
    let a = 0;
    if (i === 0) { a = swing(q - 1.1, 62) + swing(q - 1.85, 71) + swing(q - 2.6, 80); const d = q < 1.5 ? 0 : q < 2.25 ? 24 : 48; s.put('nail', 436, 274 + d); }
    if (i === 1) a = swing((q - 1.2) / 1.5, 72);
    if (i === 2) a = 58 * hump(q, 1.1, 1.7, 2.7, 3.3);
    for (let j = 0; j < 3; j++) {
      s.show(`do-${j}`, i === j ? Math.min(at(q, 0, .35), 1 - at(q, 4.05, 4.4)) : 0); s.show(`word-${j}`, i === j ? hump(q, .6, .9, 3.4, 3.7) : 0);
      const v = i === j ? on : 0, X = rest[j][0] + (280 - rest[j][0]) * v, Y = 300 - 130 * v - 60 * Math.sin(Math.min(1, v) * Math.PI);
      s.el[`part-${j}`].setAttribute('transform', `rotate(${n(a * +(i === j))} 280 300) translate(${n(X)} ${n(Y)})`); s.show(`part-${j}`, 1);
    }
    s.el.stick.setAttribute('transform', `translate(280 300) rotate(${n(a)})`);
    const f = i === 1 ? Math.max(0, q - 1.7) : 0; s.put('weight', 435, Math.min(98, 520 * f * f)); 
    const lit = i === 2 ? at(q, 1.6, 2) : 0, jet = i === 2 ? hump(q, .9, 1.2, 3, 3.3) : 0;
    s.put('candle', 486, 212); s.show('candle', +(lit > 0)); s.path('lit-1', flame(t, 15 * lit, 44 * lit)); s.path('lit-2', flame(t + 1, 7 * lit, 22 * lit, 2));
    s.put('jet', 0, -58); s.show('jet', +(jet > 0)); s.path('jet-1', flame(t, 20 * jet, 56 * jet)); s.path('jet-2', flame(t + 1, 10 * jet, 30 * jet, 2));
  } },
  circle: { long: 9.4, still: 3.9, draw: (t, s) => {
    const runs = [['arc-in', 0, .8], ['arc-0', 1.3, 2.7], ['arc-1', 3.2, 4.2], ['arc-2', 4.7, 6.1]], wake = [[.8, 0], [2.7, 1], [4.2, 2], [6.1, 0]], end = 1 - at(t, 8.6, 9.2); let dot = false;
    for (const [e, a, b] of runs) { const p = ease(at(t, a, b)); s.trail(e, p); if (p > 0) s.show(e, end); if (p > 0 && p < 1) { const c = s.el[e].getPointAtLength(p * s.el[e].getTotalLength()); s.set('dot', 'cx', c.x); s.set('dot', 'cy', c.y); dot = true; } }
    s.show('dot', +dot);
    for (let i = 0; i < 3; i++) { const hit = wake.filter(([a, j]) => j === i && t >= a), on = hit.length && t < 8.6, u = hit.length ? t - hit.at(-1)[0] : 9; s.el[`disc-${i}`].classList.toggle('lit', !!on); s.el[`disc-${i}`].setAttribute('transform', `scale(${n(1 + .16 * Math.exp(-u * 5) * Math.cos(u * 12))})`); s.el[`word-${i}`].classList.toggle('hot', !!on); }
  } },
  /* The tool crosses the border: left of it the real parts, right of it the same thing as the game shows it */
  becomes: { long: 9.4, still: 4.75, draw: (t, s) => {
    const x = go(t, 3.5, 5.6, 268, 700), end = 1 - at(t, 8.8, 9.3), k = .78, turn = 30 + (t > 5.8 ? -58 * hump(t, 5.9, 6.4, 6.55, 6.8) + 34 * hump(t, 6.55, 6.8, 7.2, 7.7) : 0), pose = `translate(${n(x)} 262) rotate(${n(turn)}) scale(${k})`;
    [[-150, .2, .9], [0, 0, .01], [150, 1.2, 1.9]].forEach(([far, a, b], i) => { const u = snap(at(t, a, b)), away = far * (1 - u); s.el[`piece-${i}`].setAttribute('transform', `${t > 5.6 ? pose.replace(n(x), '262.00') : pose} translate(${n(i === 1 ? 0 : (i ? 60 : -60) * (1 - u))} ${n(-237 + away)})`); s.show(`piece-${i}`, t > 5.6 ? Math.min(at(t, 5.6, 5.9), end) : i === 1 ? at(t, 0, .2) : at(t, a, a + .2)); });
    s.el.sword.setAttribute('transform', `${pose} translate(0 -160) scale(1.12)`); s.show('sword', end); s.path('fl-1', blaze(t, 30, 1.5)); s.path('fl-2', blaze(t + .4, 24, .6));
    [[118, 306, .7], [282, 224, .2], [394, 158, 1.7]].forEach(([y, to, a], i) => { const e = s.el[`name-${i}`], w = e.querySelector('text').getComputedTextLength(); s.show(`name-${i}`, hump(t, a, a + .3, 3.2, 3.5)); s.path(`to-${i}`, `M${n(24 + w + 12)} ${y}H${Math.max(to, 24 + w + 20)}`); });
    const u = ease(at(t, 6.55, 6.8)); s.path('swoosh', `M${n(700 + 198 * Math.sin(-28 * rad))} ${n(262 - 198 * Math.cos(-28 * rad))}A198 198 0 0 1 ${n(700 + 198 * Math.sin((-28 + 92 * u) * rad))} ${n(262 - 198 * Math.cos((-28 + 92 * u) * rad))}`); s.show('swoosh', u > 0 ? 1 - at(t, 6.9, 7.4) : 0);
  } },
  levels: { long: 15, still: 3.5, draw: (t, s) => {
    const x = t < 5.6 ? walkTo(t, .4, 1.8, 30, 150) : t < 11 ? walkTo(t, 5.6, 7.3, 150, 440) : walkTo(t, 11, 13.1, 440, 790), moves = between(t, [.4, 1.8], [5.6, 7.3], [11, 13.1]), seen = Math.min(at(t, .1, .35), 1 - at(t, 14.3, 14.8)), kick = t > 2 && t < 4 ? Math.exp(-((t - 2) % .5) * 14) : 0;
    s.walk('man', x, 500, { far: x, stride: +moves, seen, hand: [21 - 3 * kick, -34] });
    const aim = 16 * hump(t, 8.3, 8.6, 10.6, 10.9); s.el.held.setAttribute('transform', `translate(${n(x + 25 - 4 * kick)} 441) rotate(${n(aim)}) scale(.26)`); s.show('held', seen); s.show('man-set', 0);
    /* the handle stays, the parts around it come and go */
    const hot = snap(at(t, .3, 1)) - ease(at(t, 7.2, 7.8)), cold = snap(at(t, 7.7, 8.3)) - ease(at(t, 14.3, 14.9));
    for (const [e, k] of [['big-', 1], ['small-', 1]]) for (const [m, v] of [['hot', hot], ['cold', cold]]) { s.put(`${e}${m}-front`, 170 * (1 - v) * k, 0); s.put(`${e}${m}-can`, 0, 90 * (1 - v) * k); s.show(`${e}${m}-front`, Math.max(0, Math.min(1, v * 1.4))); s.show(`${e}${m}-can`, Math.max(0, Math.min(1, v * 1.4))); }
    for (let i = 0; i < 4; i++) { const u = at(t, 2 + i * .5, 2.45 + i * .5); s.put(`shot-${i}`, 206 + 112 * u, 441 - 6 * u); s.show(`shot-${i}`, u > 0 && u < 1 ? 1 : 0); }
    const fire = ease(at(t, 2.4, 4)) * (1 - ease(at(t, 4.9, 5.5))), left = 1 - ease(at(t, 4, 5.2)), back = at(t, 14.4, 14.9);
    s.put('tree', 340, 500, ` scale(${n(back ? 1 : .55 + .45 * left)} ${n(back ? 1 : Math.max(.01, left))})`); s.show('tree', back || (left > .02 ? 1 : 0));
    s.put('burn', 340, 502); s.show('burn', +(fire > .01)); s.path('burn-1', flame(t, 54 * fire, 165 * fire)); s.path('burn-2', flame(t + 1, 30 * fire, 92 * fire, 2));
    const mist = hump(t, 8.6, 8.9, 10.6, 10.9), reach = ease(at(t, 8.7, 10.5)), ox = 497, oy = 452, ice = 164 * reach * (1 - back);
    [1, .72, .42].forEach((m, i) => { const w = (40 + 120 * reach) * m + 6 * Math.sin(t * 9 + i); s.path(`mist-${3 - i}`, `M${ox} ${oy - 5}Q${n(ox + w * .6)} ${n(oy - 16 * m)} ${n(ox + w)} ${n(oy + 14)}Q${n(ox + w * .95)} ${n(oy + 34)} ${n(ox + w * .8)} 500H${n(ox + w * .2)}Z`); s.show(`mist-${3 - i}`, mist); });
    s.set('ice', 'width', ice); s.show('crack', at(t, 10.3, 10.7) * (1 - back)); s.path('wave', `M480 ${508}` + [...Array(12)].map((_, i) => `q10 ${n((i % 2 ? 7 : -7) * Math.sin(t * 2.4 + 1))} 20 0`).join('') + 'V520H480Z');
    const win = at(t, 13.1, 13.9), r = 20 + 60 * ease(win); s.put('goal', 850, 500 - 14 * Math.sin(at(t, 13.1, 13.6) * Math.PI)); s.path('ring', `M${n(850 - r)} 477a${n(r)} ${n(r)} 0 1 0 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-2 * r)} 0`); s.show('ring', win > 0 && win < 1 ? 1 - win : 0);
    s.el['word-0'].classList.toggle('hot', between(t, [1.8, 5.6])); s.el['word-1'].classList.toggle('hot', between(t, [7.7, 13.1])); 
  } },
  'step-1': { long: 2.6, still: 0, draw: (t, s) => { const h = Math.abs(Math.sin(at(t, .3, 1.5) * Math.PI * 2)) * 26 * (t < .9 ? 1 : .4), q = h < 5 && between(t, [.3, 1.6]) ? 1 - (5 - h) * .02 : 1; s.put('bang', 100, 172 - h * .8, ` scale(${n(.8 * (2 - q))} ${n(.8 * q)})`); } },
  'step-2': { long: 3.4, still: 1.22, draw: (t, s) => press(s, t) },
  'step-3': { long: 3, still: 1.6, draw: (t, s) => { const u = snap(at(t, .4, 1.1)) - ease(at(t, 2.4, 2.9)); s.put('top', 100 - 44 * (1 - u), 92 - 14 * (1 - u), ` rotate(${n(-34 * (1 - u))})`); s.put('low', 100 + 30 * (1 - u), 94 + 10 * (1 - u), ` rotate(${n(18 * (1 - u))})`); s.put('snap', 100, 93); s.show('snap', hump(t, .75, .85, 1.1, 1.5)); } },
  'step-4': { long: 3.4, still: 1.22, draw: (t, s) => press(s, t) },
  'step-5': { long: 2.4, still: .75, draw: (t, s) => { const u = hump(t, .4, .6, .9, 1.1), b = hump(t, .55, .7, 1.2, 1.6), k = Math.exp(-Math.max(0, t - .6) * 6) * +(t > .6); s.put('kick', -7 * k, 0); s.put('pull', -9 * u, 0); s.put('blast', 140, 60, ' rotate(90)'); s.show('blast', +(b > .01)); s.path('blast-1', flame(t, 24 * b, 58 * b)); s.path('blast-2', flame(t + 1, 13 * b, 34 * b, 2)); } },
};

export const wireMoves = view => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, boxes = new Map(), follow = [];
  const watch = new IntersectionObserver(list => { for (const e of list) boxes.get(e.target)?.(e.isIntersecting); }, { threshold: .35 });
  for (const box of view.querySelectorAll('[data-move]')) {
    const { long, still, draw, drag, find } = SCENES[box.dataset.move], s = parts(box), button = box.querySelector('.rl-hold'), words = button?.dataset.words.split('|');
    let t = calm ? still : 0, last = 0, raf = 0, seen = false, held = calm, pulled = false;
    const step = now => { raf = 0; if (!box.isConnected || !seen || held || pulled) return; t = (t + Math.min(.05, (now - last) / 1000)) % long; last = now; draw(t, s); raf = requestAnimationFrame(step); };
    const run = () => { box.classList.toggle('held', held); button?.setAttribute('aria-label', words[+held]); if (seen && !held && !pulled && !raf) { last = performance.now(); raf = requestAnimationFrame(step); } };
    if (button) button.addEventListener('click', () => { held = !held; run(); if (box.dataset.move === 'becomes') follow.forEach(f => f(held)); });
    else follow.push(v => { held = v; run(); });
    if (drag) {
      const pic = box.querySelector('svg'), pull = e => { const r = pic.getBoundingClientRect(), v = Math.max(0, Math.min(1, drag((e.clientX - r.left) / r.width * 900))); t = find(v); draw(t, s, v); };
      pic.addEventListener('pointerdown', e => { pulled = true; pic.setPointerCapture(e.pointerId); pull(e); });
      pic.addEventListener('pointermove', e => { if (pulled) pull(e); });
      for (const k of ['pointerup', 'pointercancel']) pic.addEventListener(k, () => { pulled = false; run(); });
    }
    boxes.set(box, v => { seen = v; run(); });
    box.seek = v => { held = true; t = v; draw(t, s); run(); };   // for checks: stand still at a moment
    draw(t, s); run(); watch.observe(box);
  }
  return () => watch.disconnect();
};

/* The moving diagrams of Realinker. Each one is a loop: draw(t) sets the whole picture for one moment, so it can stop anywhere.
   They run only while they can be seen. With reduced motion they stand still at the moment that says most, and the button plays them. */
const at = (t, a, b) => { const u = Math.max(0, Math.min(1, (t - a) / (b - a))); return u; };
const ease = u => u * u * (3 - 2 * u), go = (t, a, b, from, to) => from + (to - from) * ease(at(t, a, b)), line = (t, a, b, from, to) => from + (to - from) * at(t, a, b);
const n = v => v.toFixed(2), rad = Math.PI / 180;

const parts = box => {
  const el = Object.fromEntries([...box.querySelectorAll('[data-e]')].map(e => [e.dataset.e, e]));
  return {
    el, put: (e, x, y, more = '') => el[e].setAttribute('transform', `translate(${n(x)} ${n(y)})${more}`), show: (e, v) => { el[e].style.opacity = n(v); },
    trail: (e, v) => { el[e].style.strokeDasharray = `${v.toFixed(4)} 2`; el[e].style.opacity = v > .001 ? 1 : 0; },
    /* A walking figure with its feet at x, y. `far` is the way walked, so the feet fit the ground; `kneel` 0 to 1 */
    walk(x, y, { far = 0, stride = 0, dir = 1, kneel = 0, hand = null, seen = 1 } = {}) {
      const p = far / 9, leg = q => { const a = Math.sin(q) * 27 * stride, bend = Math.max(0, Math.cos(q)) * 42 * stride; return [a, bend]; }, bone = (px, py, a, l) => [px + Math.sin(a * rad) * l, py + Math.cos(a * rad) * l];
      const hip = [-1 - 5 * kneel, -23 + 5 * kneel - Math.abs(Math.cos(p)) * 1.2 * stride], neck = [hip[0] + 2 + 18 * kneel, hip[1] - 17 + 9 * kneel];
      const legs = [p, p + Math.PI].map((q, i) => {
        const [a, bend] = leg(q), stand = i ? -5 : 5, k = bone(...hip, a + stand * (1 - stride), 12), f = bone(...k, a - bend + stand * (1 - stride), 11.5);
        const K = i ? [-3, -3] : [12, -14], F = i ? [-20, -2] : [14, -1], m = (u, v) => [u[0] + (v[0] - u[0]) * kneel, u[1] + (v[1] - u[1]) * kneel];
        return [m(k, K), m(f, F)];
      });
      const sh = [neck[0], neck[1] + 2], arm = q => { const e = bone(...sh, -Math.sin(q) * 24 * stride - 8, 9); return [e, bone(...e, -Math.sin(q) * 24 * stride + 24, 9)]; };
      const [e1, h1] = arm(p), reach = hand ? [[(sh[0] + hand[0]) / 2, Math.max(sh[1], hand[1]) + 2], hand] : arm(p + Math.PI), d = c => c.map(v => v.map(n).join(' ')).join('L');
      el.limbs.setAttribute('d', `M${d([neck, hip, ...legs[0]])}M${d([hip, ...legs[1]])}M${d([sh, e1, h1])}M${d([sh, ...reach])}`);
      el.head.setAttribute('cx', n(neck[0] + 3)); el.head.setAttribute('cy', n(neck[1] - 10));
      el.man.setAttribute('transform', `translate(${n(x)} ${n(y)}) scale(${n(dir)} 1)`); el.man.style.opacity = n(seen);
    },
  };
};

const SCENES = {
  dial: { long: 7, still: 2.1, draw: (t, s) => {
    const v = t < 3.8 ? go(t, .8, 3, 0, 1) : go(t, 4.2, 6.4, 1, 0), y = 206 - 76 * v, up = t > .8 && t < 3, down = t > 4.2 && t < 6.4;
    s.put('virtual', 580, 90); s.put('real', 580, 246); s.put('sight', 580, y);
    s.show('virtual', .25 + .75 * v); s.show('real', 1 - .75 * v); s.show('word-virtual', .4 + .6 * v); s.show('word-real', 1 - .6 * v);
    s.el['word-sight'].setAttribute('y', n(y + 6)); s.el.beam.setAttribute('d', `M322 110L430 ${n(y - 62)}V${n(y + 62)}L322 122Q314 116 322 110Z`);
    s.show('more', up ? 1 : .3); s.show('less', down ? 1 : .3);
  } },
  dual: { long: 9.6, still: 5.4, draw: (t, s) => {
    const x = t < 3 ? line(t, 0, 2.3, 30, 290) : t < 5.8 ? line(t, 3.7, 5.6, 290, 540) : line(t, 6.6, 8.9, 540, 850), b = ease(at(t, 3, 3.6)) - ease(at(t, 5.8, 6.4)), moves = t < 2.3 || (t > 3.7 && t < 5.6) || (t > 6.6 && t < 8.9), end = 1 - at(t, 9.1, 9.5);
    s.walk(x, 118 + 180 * b, { far: x, stride: +moves, seen: Math.min(at(t, 0, .25), end) });
    const way = t < 3 ? x - 30 : t < 5.8 ? 260 + 180 * b + (x - 290) : 690 + 180 * (1 - b) + (x - 540);
    s.trail('trail', way / 1180); if (end < 1) s.show('trail', end);
    s.show('a', 1 - .7 * b); s.show('b', .3 + .7 * b); s.show('stop', t > 1.6 && t < 3.6 ? 1 : .35); s.el.stop.classList.toggle('hot', t > 1.6 && t < 3.6);
    s.show('to-b', Math.min(at(t, 2.9, 3.2), end)); s.show('to-a', Math.min(at(t, 6.2, 6.5), end)); s.show('set', 0);
  } },
  bridge: { long: 12.4, still: 8.3, draw: (t, s) => {
    const x = t < 3.2 ? line(t, 0, 2, 40, 350) : t < 4.7 ? line(t, 3.4, 4.3, 350, 240) : t < 9.4 ? line(t, 5, 5.9, 240, 350) : line(t, 9.6, 11.7, 350, 850), b = ease(at(t, 2.8, 3.3)) - ease(at(t, 6.1, 6.7)), y = 118 + 212 * b;
    const moves = t < 2 || (t > 3.4 && t < 4.3) || (t > 5 && t < 5.9) || (t > 9.6 && t < 11.7), left = t > 3.3 && t < 4.9, kneel = ease(at(t, 6.7, 7)) - ease(at(t, 9.1, 9.4)), end = 1 - at(t, 11.9, 12.3), held = t > 4.5;
    /* three blows, each lays a third of the bridge */
    const T = t - 7, k = Math.floor(T / .7), u = T / .7 - k, hits = t >= 7 && k < 3, lift = hits ? (u < .55 ? ease(u / .55) : 1 - ((u - .55) / .15 < 1 ? ((u - .55) / .15) ** 2 : 1)) : 0, laid = t < 7 ? 0 : Math.min(3, k + at(u, .7, .95)) / 3;
    const hand = kneel > 0 ? [16 + 12 * kneel - 4 * lift, -30 + 12 * kneel - 26 * lift * kneel] : t > 4.3 && t < 4.6 ? [22, -36] : held && t < 9.4 ? [15, -27] : null, dir = left ? -1 : 1;
    s.walk(x, y, { far: x, stride: +moves, dir, kneel, hand, seen: Math.min(at(t, 0, .25), end) }); s.show('set', b > .5 ? 1 : 0);
    if (held && t < 9.4) { const turn = kneel * (98 - 118 * lift) + (1 - kneel) * 8; s.put('tool', x + dir * hand[0], y + hand[1], ` rotate(${n(turn * dir)}) scale(.8) translate(0 -40)`); }
    else if (!held) s.put('tool', 215, 248, ' rotate(0)');
    s.show('tool', held ? 1 - at(t, 9.2, 9.4) : at(t, 0, .25));
    s.el.fix.setAttribute('transform', `translate(394 120) scale(${n(Math.max(.001, laid))} 1)`); s.show('fix', laid ? end : 0);
    s.show('a', 1 - .7 * b); s.show('b', .3 + .7 * b); s.show('ask', at(t, 2, 2.2) - at(t, 2.8, 3)); s.show('found', at(t, 4.2, 4.5));
    s.trail('down', at(t, 2.8, 3.3)); if (end < 1 || t > 6.1) s.show('down', Math.min(end, 1 - .7 * at(t, 6.1, 6.5))); s.trail('up', at(t, 6.1, 6.7)); if (end < 1) s.show('up', end);
    s.show('in', Math.min(at(t, 6.2, 6.6), end)); s.show('done', Math.min(at(t, 9, 9.3), end));
  } },
  hammer: { long: 8.4, still: 4.5, draw: (t, s) => {
    const out = go(t, 1.7, 2.7, 0, 1) - go(t, 5.7, 6.5, 0, 1), blow = q => q < 0 || q > .75 ? 0 : q < .4 ? -26 * ease(q / .4) : q < .52 ? -26 + 44 * ((q - .4) / .12) ** 2 : 18 * (1 - ease((q - .52) / .23));
    s.put('whole', 130, 24, ` rotate(${n(blow(t - .3) + blow(t - 6.9))} 0 114)`);
    s.put('head', 130 + 320 * out, 24 + 38 * out); s.put('handle', 130 + 620 * out, 24); s.show('head', +(out > 0)); s.show('handle', +(out > 0));
    const words = at(t, 2.5, 2.9) - at(t, 5.5, 5.8); for (const e of ['signs', 'word-head', 'word-handle']) s.show(e, words);
  } },
  circle: { long: 9.4, still: 4.6, draw: (t, s) => {
    /* in once, then twice round */
    const u = t < 1 ? t : 1 + (t - 1) % 4.2, runs = [[0, .8], [1, 2.1], [2.4, 3.5], [3.8, 5]]; let on = -1;
    runs.forEach(([a, b], i) => {
      const p = i ? ease(at(u, a, b)) : at(t, a, b), e = s.el[`arc-${i}`]; s.trail(`arc-${i}`, p); if (i && p === 1) s.show(`arc-${i}`, 1 - .75 * at(u, b, b + 1));
      if (p > 0 && p < 1) { const q = e.getPointAtLength(p * e.getTotalLength()); s.el.dot.setAttribute('cx', n(q.x)); s.el.dot.setAttribute('cy', n(q.y)); on = i; }
    });
    s.show('dot', on < 0 ? 0 : 1); const lit = u < .7 ? -1 : u < 1.4 ? 0 : u < 2 ? -1 : u < 2.8 ? 1 : u < 3.4 ? -1 : u < 4.2 ? 2 : u < 4.9 ? -1 : 0;
    for (let i = 0; i < 3; i++) s.el[`word-${i}`].classList.toggle('hot', i === lit);
  } },
};

export const wireMoves = view => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, boxes = new Map();
  const watch = new IntersectionObserver(list => { for (const e of list) boxes.get(e.target)?.(e.isIntersecting); }, { threshold: .35 });
  for (const box of view.querySelectorAll('[data-move]')) {
    const { long, still, draw } = SCENES[box.dataset.move], s = parts(box), button = box.querySelector('.rl-hold'), words = button.dataset.words.split('|');
    let t = calm ? still : 0, last = 0, raf = 0, seen = false, held = calm;
    const step = now => { raf = 0; if (!box.isConnected || !seen || held) return; t = (t + Math.min(.05, (now - last) / 1000)) % long; last = now; draw(t, s); raf = requestAnimationFrame(step); };
    const run = () => { box.classList.toggle('held', held); button.setAttribute('aria-label', words[+held]); if (seen && !held && !raf) { last = performance.now(); raf = requestAnimationFrame(step); } };
    button.addEventListener('click', () => { held = !held; run(); });
    boxes.set(box, v => { seen = v; run(); });
    box.seek = v => { held = true; t = v; draw(t, s); run(); };   // for checks: stand still at a moment
    draw(t, s); run(); watch.observe(box);
  }
  return () => watch.disconnect();
};

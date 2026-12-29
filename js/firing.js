/* The first two prototypes of Reverse Slingshot, fired by hand. While the dot on the button or the trigger is held, the signal runs along the wires of the drawing, part by part, and the electromagnet strikes.
   Order and wiring follow the drawings in js/slingshot.js. Everything is slowed down; the words below each drawing give the real pace. */
const RUNS = {   // seconds: the wires as [name, from, to], the notes as [number, from], and the first strike
  one: { go: [['ask', .1, .6], ['answer', .75, 1.15], ['power', 1.25, 1.55], ['power2', 1.4, 1.6]], note: [[0, 0], [3, .6], [1, 1.15], [4, 1.25], [2, 1.6], [5, 1.6]], switch: 1.15, strike: 1.6 },
  two: { air: [.1, .85], screen: .85, go: [['out', 1, 1.25], ['in', 1.25, 1.55], ['answer', 1.7, 1.95], ['power', 2.05, 2.35], ['power2', 2.2, 2.4]], note: [[0, 0], [1, .85], [2, 1.55]], switch: 1.95, strike: 2.4 },
};
const EVERY = .62, ON = .24, HIT = .06, REST = .7;   // one strike to the next, how long the coil has power, when the core lands, how long the picture stays lit
const part = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));

const fire = (box, run) => {
  const $ = q => box.querySelector(q), $$ = q => [...box.querySelectorAll(q)], button = $('.hold'), svg = $('.draw svg'), calm = matchMedia('(prefers-reduced-motion: reduce)');
  const wires = run.go.map(([n, a, b]) => [$(`[data-go=${n}]`), a, b]), air = $('.air'), beads = $$('.beads circle'), long = air?.getTotalLength(), notes = run.note.map(([n, a]) => [$(`li[data-part="${n}"]`), a]);
  const kick = $('.kick'), press = $('.press'), spring = $('.spring'), core = $('.core'), heat = $$('.kick .heat, [data-part="5"] .heat'), led = $('.led'), hit = $('.hit'), push = $('.push'), screen = $$('.code, .target'), target = $('.target');
  const by = +(core?.dataset.by || 34), end = +spring.dataset.end, wide = +spring.dataset.w;
  let raf = 0, t = 0, last = 0, held = false, strikes = 0, stop = Infinity;
  const draw = () => {
    const since = t - run.strike, n = Math.floor(since / EVERY), u = since < 0 || n >= strikes ? Infinity : since - n * EVERY, over = t > stop, on = u < ON;
    for (const [w, a, b] of wires) { const p = calm.matches ? +(t >= a) : part(t, a, b); w.style.strokeDasharray = `${p} 2`; w.style.opacity = over || !p ? 0 : /power/.test(w.dataset.go) && since >= 0 && !on ? .25 : 1; }
    if (air) { const p = part(t, ...run.air); beads.forEach((c, i) => { const k = p * 1.3 - i * .045, seen = !calm.matches && p > 0 && p < 1 && k > 0 && k < 1; c.style.opacity = seen ? 1 - i * .12 : 0; if (seen) { const q = air.getPointAtLength(k * long); c.setAttribute('cx', q.x); c.setAttribute('cy', q.y); } }); }
    for (const [li, a] of notes) li.classList.toggle('lit', t >= a && !over);
    const seen = !over && t >= run.screen; for (const s of screen) s.style.opacity = +seen;
    if (target) target.style.transform = seen && !calm.matches ? `translateY(${(-16 * Math.abs(Math.sin(Math.min(1, ((t - run.screen) % EVERY) / .3) * Math.PI))).toFixed(1)}px)` : '';
    /* the core flies in with the power, stays, and the spring brings it back; the whole gun answers when it lands */
    const x = u === Infinity ? 0 : by * (u < HIT ? (u / HIT) ** 2 : on ? 1 : (1 - part(u, ON, ON + .2)) ** 2), v = u - HIT, back = u === Infinity || v < 0 || calm.matches ? 0 : 20 * Math.exp(-v * 8) * Math.cos(v * 13) * part(v, 0, .03);
    core?.setAttribute('transform', `translate(${x.toFixed(2)} 0)`); spring.setAttribute('transform', `translate(${end} 0) scale(${((wide - x) / wide).toFixed(4)} 1) translate(${-end} 0)`);
    kick.setAttribute('transform', `translate(${back.toFixed(2)} 0)`); for (const h of heat) h.style.opacity = on ? .85 : 0;
    led.style.fill = !over && t >= run.switch && (since < 0 || on) ? '#e05b32' : ''; if (hit) hit.style.opacity = u > HIT && u < HIT + .16 ? 1 : 0; push?.setAttribute('transform', `translate(${on ? 16 : 0} 0)`);
    press.setAttribute('transform', `translate(${held || t < .25 && raf ? 7 : 0} 0)`);
  };
  const step = now => {
    if (!box.isConnected) return;
    t += Math.min(.05, (now - last) / 1000); last = now;
    if (held && t >= run.strike + strikes * EVERY - .02) strikes++;   // still held: one more
    stop = held ? Infinity : run.strike + strikes * EVERY + REST - EVERY + ON;
    if (t > stop + .1) { raf = 0; t = 0; strikes = 0; box.classList.remove('running'); clear(); return; }
    raf = requestAnimationFrame(step); draw();
  };
  const clear = () => { stop = -1; t = 0; for (const [li] of notes) li.classList.remove('lit'); draw(); for (const [li] of notes) li.classList.remove('lit'); };
  const down = () => {
    if (held) return; held = true; button.classList.add('down'); look();
    if (raf && t > run.strike) { t = run.strike + strikes * EVERY; }   // pressed again while it is still lit: strike at once
    else if (!raf) { t = 0; strikes = 1; last = performance.now(); box.classList.add('running'); raf = requestAnimationFrame(step); }
  };
  const up = () => { held = false; button.classList.remove('down'); };
  button.addEventListener('pointerdown', e => { if (e.button) return; button.setPointerCapture(e.pointerId); down(); });
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture', 'blur']) button.addEventListener(n, up);
  button.addEventListener('contextmenu', e => e.preventDefault());
  button.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) down(); } });
  button.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); up(); } });
  button.addEventListener('click', e => { if (!e.detail && !held) { down(); up(); } });   // a screen reader clicks without pressing

  /* Pointing at a part or its note shows which belongs to which */
  let timer;
  const look = n => {
    clearTimeout(timer); if (n !== undefined && box.classList.contains('running')) return;
    box.classList.toggle('looking', n !== undefined);
    for (const g of [...svg.children, ...kick.children]) if (g !== kick && !g.matches('.marks')) g.classList.toggle('dim', n !== undefined && g.dataset.part !== n);
    for (const li of $$('li')) li.classList.toggle('dim', n !== undefined && li.dataset.part !== n);
  };
  for (const g of $$('[data-part]')) {
    g.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') look(g.dataset.part); });
    g.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') look(); });
    g.addEventListener('click', e => { if (e.pointerType && e.pointerType !== 'mouse') { look(g.dataset.part); timer = setTimeout(look, 2400); } });
  }
};
export const wireFiring = view => { for (const n in RUNS) { const box = view.querySelector(`.sling.${n}`); if (box) fire(box, RUNS[n]); } };

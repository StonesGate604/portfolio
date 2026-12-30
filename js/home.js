/* The sentence at the top of the Projects page. Its three words do what they say, and the orange dot, which is also the full stop, does it with them.
     move     the dot hops from letter to letter, and each letter gives way under it
     glow     the dot is a lamp: letters near it light up and cool down slowly
     respond  the letters rise and lean towards the dot
   With a mouse, the dot follows the pointer over a word. On entering the page, and on a tap, each word plays by itself once. */
const ACTS = ['move', 'glow', 'respond'];
const HOP = .3, PLAY = { move: 1.75, glow: 2.1, respond: 2.1 };
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

/* The words of the sentence in both languages: text before each act, the act, text after it */
const LINES = {
  en: ['I make things that ', [['', 'move', ', '], ['', 'glow', ', '], ['or ', 'respond', '']], 'I make things that move, glow, or respond.'],
  zh: ['<span class="keep">我做的东西</span>', [['', '会动', '，'], ['会', '发光', '，'], ['也会', '回应', '']], '我做的东西会动，会发光，也会回应。'],
};
const STOP = '<i class="stop"><i class="slot"></i></i>';
export const sentence = lang => {
  const [open, parts, label] = LINES[lang];
  return `<h1 class="line" aria-label="${label}"><span aria-hidden="true">${open}${parts.map(([before, word, after], i) =>
    `<span class="keep">${before}<span class="act" data-act="${ACTS[i]}">${[...word].map(c => `<b>${c}</b>`).join('')}</span>${after.trim()}${i === 2 ? STOP : ''}</span>${after.endsWith(' ') ? ' ' : ''}`).join('')}</span></h1>`;
};

/* moveDot(x, y) puts the dot at a point of the window; home() sends it back to the full stop */
export const playSentence = (el, { moveDot, home }) => {
  const words = [...el.querySelectorAll('.act')].map(w => ({ el: w, act: w.dataset.act, letters: [...w.querySelectorAll('b')].map(b => ({ el: b, y: 0, vy: 0, r: 0, vr: 0, s: 0, vs: 0, heat: 0 })) }));
  const dot = { x: 0, y: 0 };
  let opening = false, word = null, t = 0, auto = true, mouse = null, queue = [], raf = 0, last = 0, size = 0;

  /* Letter positions without their own movement */
  const measure = () => {
    size = parseFloat(getComputedStyle(el).fontSize);
    for (const w of words) for (const l of w.letters) {
      const p = w.el.getBoundingClientRect();
      l.cx = p.left + l.el.offsetLeft + l.el.offsetWidth / 2; l.mid = p.top + l.el.offsetTop + l.el.offsetHeight * .56;
      l.top = l.mid - size * (/[lt\u4e00-\u9fff]/.test(l.el.textContent) ? .5 : .3);
    }
  };
  const here = () => { const b = el.querySelector('.stop .slot').getBoundingClientRect(); dot.x = b.left; dot.y = b.top; };
  const start = (w, self) => {
    if (!word) here();
    word = w; t = 0; auto = self; w.from = { ...dot }; w.hit = -1;
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
  };
  const stop = () => { word = null; home(); const next = queue.shift(); if (next) wait = setTimeout(() => start(next, true), 420); };
  let wait = 0;

  const steer = dt => {
    const w = word, L = w.letters, first = L[0], end = L.at(-1);
    if (w.act === 'move') {
      const n = Math.floor(t / HOP), u = t / HOP - n, lap = k => { const m = L.length * 2 - 2, j = k % m; return L[j < L.length ? j : m - j]; };
      const a = n ? lap(n - 1) : null, b = lap(n), r = size * .1;
      const from = a ? { x: a.cx, y: a.top - r } : w.from, to = { x: b.cx, y: b.top - r };
      dot.x = from.x + (to.x - from.x) * u; dot.y = from.y + (to.y - from.y) * u - size * (n ? .42 : .7) * 4 * u * (1 - u);
      if (n > w.hit) { w.hit = n; if (a) { a.vs += 9; a.vy += size * 3.2; } }
    } else {
      let x, y;
      if (auto || !mouse) {
        const u = clamp(t / PLAY[w.act]), e = u * u * (3 - 2 * u), glow = w.act === 'glow';
        x = first.cx + (end.cx - first.cx) * (glow ? e : .5 - .5 * Math.cos(e * Math.PI * 2)); y = first.mid - size * (glow ? .1 + .25 * Math.sin(u * Math.PI) : .62);
      } else { x = mouse.x; y = mouse.y; }
      const k = 1 - Math.exp(-dt * 11); dot.x += (x - dot.x) * k; dot.y += (y - dot.y) * k;
    }
    moveDot(dot.x, dot.y);
  };
  const tick = now => {
    const dt = clamp((now - last) / 1000, 0, .032); last = now; t += dt;
    if (!el.isConnected) { raf = 0; return; }
    measure();
    if (word) { steer(dt); if (auto && t > PLAY[word.act]) stop(); }
    let alive = !!word;
    for (const w of words) for (const l of w.letters) {
      const on = w === word, dx = dot.x - l.cx, near = on ? Math.exp(-((dx / size) ** 2) * 1.9) : 0, lean = on && w.act === 'respond';
      const ty = lean ? -size * .2 * near : 0, tr = lean ? clamp(dx / size, -1, 1) * 17 * Math.exp(-Math.abs(dx / size) * .5) : 0;
      l.vy += ((ty - l.y) * 210 - l.vy * 13) * dt; l.y += l.vy * dt;
      l.vr += ((tr - l.r) * 170 - l.vr * 13) * dt; l.r += l.vr * dt;
      l.vs += (-l.s * 420 - l.vs * 15) * dt; l.s += l.vs * dt;
      const h = w.act === 'glow' ? near : 0; l.heat += (h - l.heat) * (1 - Math.exp(-dt * (h > l.heat ? 14 : 1.9)));
      const calm = Math.abs(l.y) + Math.abs(l.r) + Math.abs(l.s) * 50 + Math.abs(l.vy) * .1 + Math.abs(l.vr) * .1 + l.heat * 10 < .12;
      if (calm && !on) { l.y = l.vy = l.r = l.vr = l.s = l.vs = l.heat = 0; l.el.style.cssText = ''; continue; }
      alive = true;
      l.el.style.transform = `translateY(${l.y.toFixed(2)}px) rotate(${l.r.toFixed(2)}deg) scale(${(1 + l.s * .5).toFixed(3)},${(1 - l.s).toFixed(3)})`;
      if (w.act === 'glow') {
        const g = l.heat;
        l.el.style.color = `color-mix(in oklab,#f08a1c ${(g * 100).toFixed(1)}%,#000)`;
        l.el.style.textShadow = `0 0 ${(size * .12).toFixed(1)}px rgb(255 173 73/${(g * .75).toFixed(3)}),0 0 ${(size * .42).toFixed(1)}px rgb(246 153 34/${(g * .6).toFixed(3)})`;
      }
    }
    raf = alive ? requestAnimationFrame(tick) : 0;
  };

  for (const w of words) {
    w.el.addEventListener('pointerenter', e => { if (e.pointerType !== 'mouse') return; clearTimeout(wait); queue = []; opening = false; mouse = { x: e.clientX, y: e.clientY }; start(w, false); });
    w.el.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') mouse = { x: e.clientX, y: e.clientY }; });
    w.el.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && word === w) stop(); });
    w.el.addEventListener('click', e => { if (e.pointerType === 'mouse') return; clearTimeout(wait); queue = []; opening = false; start(w, true); });
  }
  return {
    intro: () => { queue = words.slice(1); opening = true; wait = setTimeout(() => { opening = false; if (el.isConnected && !word) start(words[0], true); }, 700); },
    busy: () => !!word,
    pending: () => !!word || queue.length > 0 || opening,
    end: () => { clearTimeout(wait); cancelAnimationFrame(raf); raf = 0; word = null; queue = []; },
  };
};

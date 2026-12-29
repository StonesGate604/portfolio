/* The questionnaire of Reverse Slingshot. The first time it is on screen the rings draw themselves, answer after answer, and the number in the middle counts with them.
   Pointing at an answer, in the ring or in the list, picks it out and puts its share in the middle. Without this file, and with reduced motion, the finished chart is simply there. */
const TIME = 1500, STAGGER = 160;
const ease = t => 1 - (1 - t) ** 3;

export const wireSurvey = box => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const charts = [...box.children].map(el => {
    const svg = el.querySelector('svg'), label = el.querySelector('.share'), rows = [...el.querySelectorAll('dl [data-i]')], shares = rows.map(r => r.querySelector('dd'));
    return { el, label, rows, shares, values: shares.map(s => parseInt(s.textContent, 10)), ticks: [...svg.querySelectorAll('[data-tick]')], arcs: [...svg.querySelectorAll('[data-i]:not([data-tick])')], nested: el === box.lastElementChild };
  });
  const paint = (c, t) => {   // t from 0 to 1
    const k = ease(t), n = c.arcs.length, whole = c.values.reduce((a, b) => a + b, 0); let from = 0;
    c.arcs.forEach((a, i) => {   // shares of one whole follow each other round the ring; the nested arcs grow together
      const part = c.values[i] / whole, own = c.nested || n < 2 ? k : Math.max(0, Math.min(1, (k - from) / part)); from += part;
      a.style.strokeDasharray = own >= 1 ? '' : `${own} 2`; a.style.visibility = own ? '' : 'hidden';
    });
    c.ticks.forEach((l, i) => { l.style.visibility = i < k * c.ticks.length ? '' : 'hidden'; });
    c.label.textContent = `${Math.round(c.values[0] * k)}%`;
    c.shares.forEach((s, i) => { s.textContent = `${Math.round(c.values[i] * k)}%`; });
  };
  if (!calm && box.getBoundingClientRect().top > innerHeight * .7) {
    charts.forEach(c => paint(c, 0));
    const seen = new IntersectionObserver(list => {
      if (!list.some(e => e.isIntersecting)) return;
      seen.disconnect(); let begun;
      const step = now => {
        begun ??= now; let busy = false;
        charts.forEach((c, i) => { const t = Math.max(0, Math.min(1, (now - begun - i * STAGGER) / TIME)); paint(c, t); busy ||= t < 1; });
        if (busy && box.isConnected) requestAnimationFrame(step); else box.dataset.done = '';
      };
      requestAnimationFrame(step);
    }, { rootMargin: '0px 0px -22% 0px' });
    seen.observe(box.querySelector('svg'));
  } else box.dataset.done = '';

  const pick = (c, i) => {
    if (!('done' in box.dataset)) return;
    c.el.classList.toggle('pick', i !== null);
    c.el.querySelectorAll('[data-i]').forEach(x => x.classList.toggle('on', x.dataset.i === i));
    c.label.textContent = `${c.values[i ?? 0]}%`;
  };
  for (const c of charts) {
    c.el.addEventListener('pointerover', e => pick(c, e.target.closest('[data-i]')?.dataset.i ?? null));
    c.el.addEventListener('pointerleave', () => pick(c, null));
  }
};

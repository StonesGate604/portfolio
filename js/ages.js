/* The five ages of controllers. The first time they are on screen a bullet flies along the middle of the drawing. Each age grows behind its nose, starting where the age begins, and its words follow.
   A click on the drawing fires again. Without this file, and with reduced motion, the finished drawing is simply there. */
const TIME = 2300, FROM = -40, TO = 1172, STEP = 200, LONG = 372, STAY = 350;
/* Fast out of the barrel, slower towards the present */
const ease = t => 1 - (1 - t) ** 1.7;

export const wireAges = box => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const svg = box.querySelector('.grow'), shot = box.querySelector('.shot'), shapes = [...box.querySelectorAll('[data-age]')], words = [...box.querySelectorAll('li')];
  let frame = 0;
  const paint = x => {
    shapes.forEach((s, i) => {
      const left = i * STEP, k = Math.max(0, Math.min(1, (x - left) / LONG));
      s.style.visibility = k ? '' : 'hidden';
      if (k < 1) s.setAttribute('transform', `translate(${left} 0) scale(${k.toFixed(4)} 1) translate(${-left} 0)`); else s.removeAttribute('transform');
    });
    words.forEach((w, i) => w.classList.toggle('wait', x < i * STEP + 30));
    shot.setAttribute('transform', `translate(${x.toFixed(1)} 0)`);
  };
  const fire = () => {
    cancelAnimationFrame(frame); let begun;
    const step = now => {
      begun ??= now; const past = now - begun, t = Math.min(1, past / TIME);
      paint(FROM + (TO - FROM) * ease(t));
      shot.style.opacity = t < 1 ? Math.min(1, past / 90) : Math.max(0, 1 - (past - TIME) / STAY);   // it ends as the tip of the last age
      if (past < TIME + STAY && box.isConnected) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
  };
  box.classList.add('shooting');
  svg.addEventListener('click', fire);
  if (box.getBoundingClientRect().top < innerHeight * .5 && scrollY > 0) return;   // already being read: leave it
  paint(FROM);
  const seen = new IntersectionObserver(list => { if (list.some(e => e.isIntersecting)) { seen.disconnect(); fire(); } }, { rootMargin: '0px 0px -25% 0px' });
  seen.observe(svg.getClientRects().length ? svg : words[0]);
};

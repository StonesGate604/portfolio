/* RoboCam's cover, alive: it blinks and glances, and while the card is hovered its eyes follow the pointer.
   The eyes are drawn over assets/img/robocam-blank.webp, the same drawing without them. In the wide place of the
   Projects page the monitor runs on to both edges. */
const TILT = .348;                      // everything on the front runs down to the right at this slope
const EYES = [[593, 426.5], [826.5, 507.5]], W = 26, H = 61.5;
const ink = 'stroke="#1c1c1c" stroke-width="2"';
/* The monitor beyond the drawing, x from a to b */
const edge = (a, b) => { const y = (x, y0) => y0 + x * TILT, band = (p, q, fill) => `<path fill="${fill}" d="M${a} ${y(a, p)}L${b} ${y(b, p)}V${q ? y(b, q) : 2400}H${b}L${a} ${q ? y(a, q) : 2400}Z"/>`;
  return band(445.5, 518, '#3e3e3e') + band(518, 547.5, '#363636') + band(547.5, 0, '#242424') + [445.5, 518, 547.5].map(p => `<path ${ink} d="M${a} ${y(a, p)}L${b} ${y(b, p)}"/>`).join(''); };
const SVG = `<svg viewBox="0 0 1600 1200" style="overflow:visible"><defs><filter id="rc-g" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="13"/></filter></defs>
${edge(-2400, 3)}${edge(1597, 4000)}<path fill="#242424" d="M0 1150H1600V2400H0Z"/><image href="assets/img/robocam-blank.webp" width="1600" height="1200"/>
<g class="look">${EYES.map(([x, y]) => { const d = `M${-W} ${-H - W * TILT}L${W} ${-H + W * TILT}V${H + W * TILT}L${-W} ${H - W * TILT}Z`; return `<g transform="translate(${x} ${y})"><g class="lid"><path d="${d}" fill="#c9d6ff" opacity=".75" filter="url(#rc-g)"/><path d="${d}" fill="#fff"/></g></g>`; }).join('')}</g></svg>`;

const penOf = box => box.querySelector('.live');
/* Drawn once and then left in place: at rest it looks like the still picture */
export const mount = box => {
  if (penOf(box)) return;
  const pen = document.createElement('div'); pen.className = 'live'; pen.setAttribute('aria-hidden', 'true'); pen.innerHTML = SVG; box.append(pen);
  const im = new Image(); im.onload = () => box.classList.add('firing'); im.src = 'assets/img/robocam-blank.webp';
};
const look = (box, x, y, ms = 170) => { const g = penOf(box).querySelector('.look'); g.style.transition = `transform ${ms}ms cubic-bezier(.3,0,.2,1)`; g.style.transform = `translate(${x}px,${y + x * TILT}px)`; };
const blink = box => penOf(box).querySelectorAll('.lid').forEach(l => l.animate({ transform: ['scaleY(1)', 'scaleY(.06)', 'scaleY(1)'] }, { duration: 210, easing: 'ease-in-out' }));

let timers = [];
const plan = steps => { timers.forEach(clearTimeout); timers = steps.map(([at, f]) => setTimeout(f, at)); };
export const LASTS = 3600;
export const fire = (box, hover) => {
  mount(box);
  if (!hover) { plan([[250, () => blink(box)], [800, () => look(box, -52, 0)], [1650, () => look(box, 58, 0)], [2500, () => look(box, 0, 0)], [2850, () => blink(box)], [3130, () => blink(box)]]); return; }
  const card = box.closest('.card'); plan([]);
  if (!card.dataset.eyes) {
    card.dataset.eyes = '1';
    card.addEventListener('pointermove', e => {
      const b = box.getBoundingClientRect(), k = v => Math.max(-1, Math.min(1, v));
      look(box, 62 * k((e.clientX - b.left - b.width * .45) / (b.width * .4)), 30 * k((e.clientY - b.top - b.height * .4) / (b.height * .5)), 120);
    });
  }
  const again = () => { blink(box); timers.push(setTimeout(again, 2600)); };
  timers.push(setTimeout(again, 500));
};
export const release = box => { plan([]); if (penOf(box)) look(box, 0, 0, 320); };

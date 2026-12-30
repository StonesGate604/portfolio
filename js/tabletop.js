/* Tabletop OS's cover, moving: the table lights the next square, and the piece moves there by itself.
   At rest the drawing is exactly assets/img/cover-tabletop-os.webp, so the two swap unseen. */
const LIT = '#1cb487', DIM = '#cbe7dc';
const SIZE = .58;    // the piece, small enough to stand on one square
const AHEAD = 420;   // ms the square is lit before the piece sets off
const GLIDE = 760;   // ms from square to square
const REST = 380;    // ms on a square before the next one lights
const BACK = 420;    // ms to the resting picture when the pointer leaves
const BASE = [397, 468];
/* Centres of the squares, in the order the piece visits them */
const SQUARES = [[504, 470.5], [397, 532], [290, 470.5], [397, 408.7]];
/* In the wide place of the Projects page the board is larger than the mark: pale squares appear around it, and the piece takes a longer way */
const at = (i, j) => [397 + (i - j) * 107, 408.7 + (i + j) * 61.7];
const TILES = []; for (let i = -7; i < 11; i++) for (let j = -7; j < 11; j++) if (i + j >= -1 && i + j <= 3 && Math.abs(i - j) <= 7 && !(i >= 0 && i < 2 && j >= 0 && j < 2)) TILES.push([i, j]);
const TOUR = [[1, 0], [2, 0], [3, 0], [3, -1], [2, -1], [1, -1], [0, -1], [0, 0], [0, 1], [-1, 1], [-1, 2], [-1, 3], [0, 3], [0, 2], [1, 2], [1, 1]];
const PALE = '#e4f0eb';
const tile = ([x, y], fill, more = '') => `<path class="sq" fill="${fill}"${more} d="M${x - 96.2} ${y}L${x} ${y - 55.5}L${x + 96.2} ${y}L${x} ${y + 55.5}Z"/>`;
const CONE = 'M365 296L319.6 460A79.5 38.5 0 1 0 474.4 460L429 296Z';
const drawing = wide => `<svg viewBox="0 0 627 627" style="overflow:visible"><g transform="translate(-83.5 -64)">${wide ? TILES.map(([i, j]) => tile(at(i, j), PALE, ` data-far="${Math.abs(i - j)}" style="opacity:0"`)).join('') : ''}${SQUARES.map(c => tile(c, LIT)).join('')}
<g transform="translate(${BASE})"><g class="go" style="transform-origin:0 0"><g class="lean" style="transform-origin:0 0"><g transform="translate(${BASE.map(n => -n)})">
<clipPath id="tt-cone"><path d="${CONE}"/></clipPath><clipPath id="tt-head"><circle cx="397" cy="237.5" r="69.3"/></clipPath>
<path fill="#2b3038" d="${CONE}"/><g clip-path="url(#tt-cone)" fill="#0b0f14"><path d="M411 296L434.6 510H490V296Z"/><circle cx="400.5" cy="253.3" r="70.3"/></g>
<circle cx="397" cy="237.5" r="69.3" fill="#0b0f14"/><g clip-path="url(#tt-head)" fill="#2b3038"><ellipse cx="392.2" cy="235.9" rx="73.8" ry="39.7" transform="rotate(-51.2 392.2 235.9)"/><path d="M437.5 178.5L363 297H300V160H437Z"/></g>
</g></g></g></g></g></svg>`;

let timer;
const later = (f, ms) => { clearTimeout(timer); timer = setTimeout(f, ms); };
const paint = (sq, fill, ms) => { sq.style.transition = `fill ${ms}ms`; sq.style.fill = fill; };
const go = (piece, x, y, size, ms) => { piece.style.transition = `transform ${ms}ms cubic-bezier(.6,0,.25,1)`; piece.style.transform = `translate(${x}px,${y}px) scale(${size})`; };

/* The squares to visit: [its place, its drawing, its colour when it is not lit] */
const tour = (pen, wide) => {
  const sq = [...pen.querySelectorAll('.sq')], near = sq.filter(s => !s.dataset.far), far = sq.filter(s => s.dataset.far);
  if (!wide) return SQUARES.map((c, i) => [c, near[i], DIM]);
  return TOUR.map(([i, j]) => { const k = TILES.findIndex(t => t[0] === i && t[1] === j), c = at(i, j);
    return k < 0 ? [c, near[SQUARES.findIndex(s => Math.hypot(s[0] - c[0], s[1] - c[1]) < 9)], DIM] : [c, far[k], PALE]; });
};
export const LASTS = 6400;
export const fire = box => {
  const wide = !!box.closest('.wide'), quick = wide ? .74 : 1;
  let pen = box.querySelector('.live');
  if (!pen) { pen = document.createElement('div'); pen.className = 'live'; pen.setAttribute('aria-hidden', 'true'); pen.innerHTML = drawing(wide); box.append(pen); pen.getBoundingClientRect(); }
  box.classList.add('firing');
  const piece = pen.querySelector('.go'), lean = pen.querySelector('.lean'), way = tour(pen, wide), near = pen.querySelectorAll('.sq:not([data-far])');
  pen.querySelectorAll('[data-far]').forEach(s => { s.style.transition = `opacity .5s ${s.dataset.far * 70}ms`; s.style.opacity = 1; });
  let at = -1;
  const step = () => {
    if (!box.isConnected) return;
    const next = (at + 1) % way.length, [[x, y], sq] = way[next], from = at < 0 ? BASE[0] : way[at][0][0];
    if (at < 0) near.forEach(s => s !== sq && paint(s, DIM, 300));
    paint(sq, LIT, 180);
    later(() => {
      if (at >= 0) paint(way[at][1], way[at][2], GLIDE);
      go(piece, x - BASE[0], y - BASE[1], SIZE, GLIDE * quick);
      // Pulled from below, the head stays behind a little and then catches up
      const a = Math.sign(from - x) * 7;
      lean.animate({ transform: ['rotate(0)', `rotate(${a}deg)`, `rotate(${-a * .45}deg)`, 'rotate(0)'], offset: [0, .35, .8, 1] }, { duration: GLIDE * quick + 160, easing: 'ease-in-out' });
      at = next;
      later(step, (GLIDE + REST) * quick);
    }, AHEAD * quick);
  };
  step();
};
export const release = box => {
  const pen = box.querySelector('.live'); if (!pen) return;
  pen.querySelectorAll('.sq').forEach(s => { paint(s, s.dataset.far ? PALE : LIT, BACK); if (s.dataset.far) { s.style.transition = 'opacity .4s, fill .4s'; s.style.opacity = 0; } });
  go(pen.querySelector('.go'), 0, 0, 1, BACK);
  later(() => box.classList.remove('firing'), BACK + 60);
};

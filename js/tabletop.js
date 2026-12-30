/* Tabletop OS's cover on hover: the table lights the next square, and the piece moves there by itself.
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
const CONE = 'M365 296L319.6 460A79.5 38.5 0 1 0 474.4 460L429 296Z';
const SVG = `<svg viewBox="0 0 627 627"><g transform="translate(-83.5 -64)">${SQUARES.map(([x, y]) => `<path class="sq" fill="${LIT}" d="M${x - 96.2} ${y}L${x} ${y - 55.5}L${x + 96.2} ${y}L${x} ${y + 55.5}Z"/>`).join('')}
<g transform="translate(${BASE})"><g class="go" style="transform-origin:0 0"><g class="lean" style="transform-origin:0 0"><g transform="translate(${BASE.map(n => -n)})">
<clipPath id="tt-cone"><path d="${CONE}"/></clipPath><clipPath id="tt-head"><circle cx="397" cy="237.5" r="69.3"/></clipPath>
<path fill="#2b3038" d="${CONE}"/><g clip-path="url(#tt-cone)" fill="#0b0f14"><path d="M411 296L434.6 510H490V296Z"/><circle cx="400.5" cy="253.3" r="70.3"/></g>
<circle cx="397" cy="237.5" r="69.3" fill="#0b0f14"/><g clip-path="url(#tt-head)" fill="#2b3038"><ellipse cx="392.2" cy="235.9" rx="73.8" ry="39.7" transform="rotate(-51.2 392.2 235.9)"/><path d="M437.5 178.5L363 297H300V160H437Z"/></g>
</g></g></g></g></g></svg>`;

let timer;
const later = (f, ms) => { clearTimeout(timer); timer = setTimeout(f, ms); };
const paint = (sq, fill, ms) => { sq.style.transition = `fill ${ms}ms`; sq.style.fill = fill; };
const go = (piece, x, y, size, ms) => { piece.style.transition = `transform ${ms}ms cubic-bezier(.6,0,.25,1)`; piece.style.transform = `translate(${x}px,${y}px) scale(${size})`; };

export const fire = box => {
  let pen = box.querySelector('.live');
  if (!pen) { pen = document.createElement('div'); pen.className = 'live'; pen.setAttribute('aria-hidden', 'true'); pen.innerHTML = SVG; box.append(pen); pen.getBoundingClientRect(); }
  box.classList.add('firing');
  const squares = [...pen.querySelectorAll('.sq')], piece = pen.querySelector('.go'), lean = pen.querySelector('.lean');
  let at = -1;
  const step = () => {
    if (!box.isConnected) return;
    const next = (at + 1) % 4, [x, y] = SQUARES[next], from = at < 0 ? BASE[0] : SQUARES[at][0];
    squares.forEach((s, i) => { if (i === next) paint(s, LIT, 180); else if (i !== at) paint(s, DIM, 300); });
    later(() => {
      if (at >= 0) paint(squares[at], DIM, GLIDE);
      go(piece, x - BASE[0], y - BASE[1], SIZE, GLIDE);
      // Pulled from below, the head stays behind a little and then catches up
      const a = Math.sign(from - x) * 7;
      lean.animate({ transform: ['rotate(0)', `rotate(${a}deg)`, `rotate(${-a * .45}deg)`, 'rotate(0)'], offset: [0, .35, .8, 1] }, { duration: GLIDE + 160, easing: 'ease-in-out' });
      at = next;
      later(step, GLIDE + REST);
    }, AHEAD);
  };
  step();
};
export const release = box => {
  const pen = box.querySelector('.live'); if (!pen) return;
  pen.querySelectorAll('.sq').forEach(s => paint(s, LIT, BACK));
  go(pen.querySelector('.go'), 0, 0, 1, BACK);
  later(() => box.classList.remove('firing'), BACK + 60);
};

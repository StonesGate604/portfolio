/* Diagrams for the Translucent Board Game Assistance System. The drawings are Kevin's pixel art, cut out; words, lines and grids are drawn here, so both languages stay readable at any size. */
import SIZES from './sizes.js';

const T = {
  en: {
    input: 'Input', output: 'Output', camera: 'Camera and computer vision', light: 'Light under the map',
    hands: [['Point', 'A resource, a target, a place.'], ['Select', 'Just before picking something up.'], ['Grasp', 'Holding a piece or a resource.']],
    layers: ['Camera', 'Hand', 'Pieces', 'Translucent board', 'LED board', 'Support plate', 'Aluminium frame', 'Connectors', 'Arduino'],
    flow: [['Camera', 'Films the table from above.'], ['OpenCV', 'Finds the objects and the hand in each picture.'], ['Unity', 'Puts them on a grid, applies the rule, draws the light.'], ['USB', 'Carries one colour value for every light.'], ['Arduino', 'Sets the LEDs, then waits for the next picture.']],
    grid: ['Pointer: the hand', 'Two pieces', 'Rule grid', 'Light grid'],
    number: 'Light', value: 'Value',
  },
  zh: {
    input: '输入', output: '输出', camera: '摄像头和计算机视觉', light: '地图下面的光',
    hands: [['指', '资源、攻击目标、位置。'], ['选', '拿起东西之前的那一刻。'], ['抓', '拿着棋子或资源。']],
    layers: ['摄像头', '手', '棋子', '半透明板', 'LED 板', '支撑板', '铝型材框架', '连接件', 'Arduino'],
    flow: [['摄像头', '从上方拍摄桌面。'], ['OpenCV', '在每帧画面里找到物体和手。'], ['Unity', '把它们放到网格上，套用规则，画出灯光。'], ['USB', '传送每一颗灯的颜色值。'], ['Arduino', '点亮 LED，再等下一帧。']],
    grid: ['光标：手的位置', '两个棋子', '规则网格', '灯光网格'],
    number: '灯号', value: '数值',
  },
};

const pic = (n, cls = '') => `<img class="cutout ${cls}" src="assets/img/${n}.webp" width="${SIZES[n][0]}" height="${SIZES[n][1]}" alt="" loading="lazy" decoding="async">`;
const arrow = back => `<svg class="arrow" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><path d="M0 6H100" vector-effect="non-scaling-stroke"/></svg><i class="tip${back ? ' left' : ''}"></i>`;
const loop = (left, top, input, output) => `<div class="loop">${left}<div><p>${top}${input}</p><span>${arrow()}</span><span>${arrow(true)}</span><p>${output}</p></div>${pic('assist-computer')}</div>`;
/* Labels to the right of a drawing. Each one: how far the drawing reaches at that height, and the height, in % */
const labelled = (art, ratio, at, words, cls = '') => `<div class="labelled ${cls}" style="aspect-ratio:${ratio}">${art}<ul>${words.map((w, i) => `<li style="top:${at[i][1]}%"><i style="width:${((67 - .6 * at[i][0]) / .33).toFixed(1)}%"></i>${w}</li>`).join('')}</ul></div>`;

/* Two grids, one above the other. The bolt is made the way the program makes it: straight steps between a few points, two lights to a square. */
const grids = () => {
  const N = 8, W = 400, X = (i, j, n) => 200 + (i - j) * (190 / n), Y = (i, j, n, top) => top + (i + j) * (110 / n);
  const cell = (i, j, n, top, fill) => { const g = .08; return `<path d="M${[[i + g, j + g], [i + 1 - g, j + g], [i + 1 - g, j + 1 - g], [i + g, j + 1 - g]].map(([a, b]) => `${X(a, b, n).toFixed(1)} ${Y(a, b, n, top).toFixed(1)}`).join('L')}Z" fill="${fill}"/>`; };
  const all = (n, top, fill) => Array.from({ length: n * n }, (_, k) => cell(k % n, k / n | 0, n, top, fill)).join('');
  const cube = (i, j, a, b, c) => { const x = X(i + .5, j + .5, N), y = Y(i + .5, j + .5, N, 34), w = 15, h = 8.7, t = 17;
    return `<path fill="${a}" d="M${x} ${y - t - h}l${w} ${h}-${w} ${h}-${w}-${h}z"/><path fill="${b}" d="M${x - w} ${y - t}l${w} ${h}v${t}l-${w}-${h}z"/><path fill="${c}" d="M${x + w} ${y - t}l-${w} ${h}v${t}l${w}-${h}z"/>`; };
  const A = [5, 1], B = [3, 6], lit = new Set(), pts = [[A[0] * 2, A[1] * 2 + 1], [12, 5], [7, 7], [9, 10], [B[0] * 2 + 1, B[1] * 2]];
  pts.slice(1).forEach(([x1, y1], k) => { let [x, y] = pts[k]; const dx = Math.abs(x1 - x), dy = Math.abs(y1 - y), sx = Math.sign(x1 - x), sy = Math.sign(y1 - y); let e = dx - dy;
    for (;;) { lit.add(`${x},${y}`); if (x === x1 && y === y1) break; const d = 2 * e; if (d > -dy) { e -= dy; x += sx; } if (d < dx) { e += dx; y += sy; } } });
  const px = X(A[0] + .5, A[1] + .5, N), py = Y(A[0] + .5, A[1] + .5, N, 34);
  return `<svg class="cutout" viewBox="0 0 ${W} 440" aria-hidden="true">${all(16, 206, '#dedede')}${[...lit].map(k => cell(...k.split(',').map(Number), 16, 206, '#e05b32')).join('')}<g opacity=".92">${all(N, 34, '#bdbdbd')}</g>
    ${cube(...B, '#4a4a4a', '#111', '#2b2b2b')}${cube(...A, '#f69a72', '#e05b32', '#b8431d')}<path d="M${px} ${py - 26}V16" stroke="#000" stroke-width="1.5" stroke-dasharray="4 3"/><circle cx="${px}" cy="11" r="6" fill="#fff" stroke="#000" stroke-width="1.5"/></svg>`;
};

/* A few values as they travel to the lights: 16 bits each, 5 for red, 6 for green, 5 for blue */
const VALUES = [0, 0, 13973, 7602, 7602, 0, 0];
const colour = v => `rgb(${(v >> 11) * 255 / 31 | 0},${(v >> 5 & 63) * 255 / 63 | 0},${(v & 31) * 255 / 31 | 0})`;

export const diagram = (name, lang) => {
  const t = T[lang] || T.en;
  return {
    question: () => loop(pic('assist-board'), '', `${t.input}<b>?</b>`, `${t.output}<b>?</b>`),
    answer: () => loop(pic('assist-stack'), pic('assist-camera', 'cam'), t.camera, t.light),
    hands: () => `<ul class="hands">${t.hands.map(([h, p], i) => `<li>${pic(`assist-hand-${i + 1}`)}<b>${h}</b><span>${p}</span></li>`).join('')}</ul>`,
    layers: () => labelled(pic('assist-layers'), '1000/1120', [[59, 1.9], [90, 17.2], [60, 25], [98, 30.7], [93, 42.4], [94, 57.2], [91, 72], [90, 87.5], [59, 97.7]], t.layers),
    flow: () => `<ol class="flow">${t.flow.map(([h, p]) => `<li><b>${h}</b><span>${p}</span></li>`).join('')}</ol>`,
    grids: () => labelled(grids(), '1000/660', [[73, 2.6], [77.5, 26], [96.5, 33.2], [97, 71.7]], t.grid, 'low'),
    values: () => `<dl class="values"><div><dt>${t.number}</dt><dd></dd><dd>${t.value}</dd></div>${VALUES.map((v, i) => `<div><dt>${i + 6}</dt><dd><i style="background:${v ? colour(v) : '#2b2b2b'}"></i></dd><dd>${v}</dd></div>`).join('')}</dl>`,
  }[name]();
};

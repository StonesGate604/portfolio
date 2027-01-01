/* Diagrams for the Translucent Board Game Assistance System. The drawings are Kevin's pixel art, cut out; words, lines and grids are drawn here, so both languages stay readable at any size. */
import { trap } from './trap.js';
import { realinker } from './realinker.js';
import { stack } from './stack.js';
import { strokes } from './strokes.js';
import SIZES from './sizes.js';
import { system } from './system.js';
import { flow } from './flow.js';
import { robocam } from './robocam.js';
import { rehab } from './rehab.js';
import { slingshot } from './slingshot.js';

const T = {
  en: {
    input: 'Input', output: 'Output', camera: 'Camera and computer vision', light: 'Light under the map',
    hands: [['Point', 'A resource, a target, a place.'], ['Select', 'Just before picking something up.'], ['Grasp', 'Holding a piece or a resource.']],
    grid: ['Pointer: the hand', 'Two pieces', 'Rule grid', 'Light grid'],
    number: 'Light', value: 'Value',
  },
  zh: {
    input: '输入', output: '输出', camera: '摄像头和计算机视觉', light: '地图下面的光',
    hands: [['指', '资源、攻击目标、位置。'], ['选', '拿起东西之前的那一刻。'], ['抓', '拿着棋子或资源。']],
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

/* The Melting Vase Maker, after the drawing on Kevin's old page: grinders fixed, foam turning and rising */
const vase = lang => {
  const [grinder, table, foam, crank] = lang === 'zh' ? ['电动打磨机，固定不动', '电动转盘', '泡沫', '手摇柄'] : ['Electric grinders, fixed', 'Electric turntable', 'Foam', 'Crank'];
  const tool = '<path d="M106 40h80l18 7v22l-18 7h-80a18 18 0 0 1 0-36zM186 40v36M204 55h10v6h-10M214 51h11v14h-11z"/>';
  const head = (x, y, a) => `<path class="full" d="M0 0L-5 -11H5Z" transform="translate(${x} ${y}) rotate(${a})"/>`;
  return `<svg class="vase-idea" viewBox="0 0 640 430" role="img" aria-hidden="true"><g>${tool}<g transform="matrix(-1 0 0 1 480 0)">${tool}</g>
    <path d="M196 88h88v84h-88zM170 172h140v7H170zM200 179h80v16h-80zM156 195h168v24H156zM168 219v154M190 219v154M290 219v154M312 219v154M190 288h100v14H190zM156 373h168v22H156z"/><circle cx="306" cy="384" r="9"/><path d="M306 393v0M230 377h67v14h-67a7 7 0 0 1 0-14z"/></g>
    <g class="go"><path d="M284 134c36 3 58 9 58 16 0 10-46 18-102 18s-102-8-102-18c0-7 22-13 58-16M356 330V206"/>${head(286, 134, 97)}${head(356, 196, 180)}</g>
    <g class="rule"><path d="M394 58h30M324 207h100M284 112h140M315 384h109"/></g><g class="word"><text x="432" y="63">${grinder}</text><text x="432" y="117">${foam}</text><text x="432" y="212">${table}</text><text x="432" y="389">${crank}</text></g></svg>`;
};

/* RoboCam's two boards, after the architecture page in the deck: data in black, power in orange */
const boards = lang => {
  const zh = lang === 'zh', box = (x, y, w, h, a, b) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"/><text class="b" x="${x + 16}" y="${y + 29}">${a}</text><text x="${x + 16}" y="${y + 50}">${b}</text>`;
  const tip = (x, y, c = 'd') => `<path class="tip-${c}" d="M${x} ${y}l-9 -4.5v9z"/>`;
  return `<svg class="boards wide-only" viewBox="0 0 900 400" role="img" aria-hidden="true"><rect class="ring" x="286" y="20" width="298" height="360"/><text x="304" y="52">${zh ? '主控板' : 'Main control board'}</text>
    ${box(1, 76, 178, 68, zh ? '电脑' : 'Computer', 'USB-C')}${box(1, 286, 178, 68, zh ? '5 V 电源' : '5 V power', zh ? '圆形电源接口' : 'DC jack')}
    ${box(304, 76, 262, 68, zh ? 'USB 集线器' : 'USB hub', 'CH334R')}${box(304, 181, 262, 68, zh ? '控制器' : 'Controller', 'XIAO ESP32-S3')}${box(304, 286, 262, 68, zh ? '电源分路' : 'Power branches', zh ? '每一路都有保险丝' : 'Each with its own fuse')}
    ${box(700, 76, 198, 68, zh ? '摄像头' : 'Camera', zh ? 'OV5693，500 万像素' : 'OV5693, 5 MP')}${box(700, 181, 198, 68, zh ? '舵机' : 'Servos', zh ? 'SC09，共用一条数据线' : 'SC09, one shared line')}${box(700, 286, 198, 68, zh ? '脸部灯板' : 'Face board', zh ? '72 颗 LED' : '72 LEDs')}
    <path d="M179 110H295M566 110H691M435 144V172M566 205H691M618 205V310H691"/><path class="pow" d="M179 320H295M566 335H691M650 335V232H691"/>
    ${tip(304, 110)}${tip(700, 110)}${tip(700, 205)}${tip(700, 310)}<path class="tip-d" d="M435 181l-4.5 -9h9z"/>${tip(304, 320, 'p')}${tip(700, 335, 'p')}${tip(700, 232, 'p')}</svg>`;
};

/* A few values as they travel to the lights: 16 bits each, 5 for red, 6 for green, 5 for blue */
const VALUES = [0, 0, 13973, 7602, 7602, 0, 0];
const colour = v => `rgb(${(v >> 11) * 255 / 31 | 0},${(v >> 5 & 63) * 255 / 63 | 0},${(v & 31) * 255 / 31 | 0})`;

export const diagram = (name, lang) => {
  if (name.startsWith('sling-')) return slingshot(name.slice(6), lang);
  if (name.startsWith('rehab-')) return rehab(name.slice(6), lang);
  if (name.startsWith('rl-')) return realinker(name.slice(3), lang);
  if (name.startsWith('stack-')) return stack(name.slice(6), lang);
  if (name === 'robocam-boards') return boards(lang) + robocam('boards', lang);
  if (name.startsWith('robocam-')) return robocam(name.slice(8), lang);
  if (name === 'vase-idea') return vase(lang);
  if (name.startsWith('strokes-')) return strokes(name.slice(8), lang);
  if (name.startsWith('trap-')) return trap(name.slice(5), lang);
  const t = T[lang] || T.en;
  return {
    question: () => loop(pic('assist-board'), '', `${t.input}<b>?</b>`, `${t.output}<b>?</b>`),
    answer: () => loop(pic('assist-stack'), pic('assist-camera', 'cam'), t.camera, t.light),
    hands: () => `<ul class="hands">${t.hands.map(([h, p], i) => `<li>${pic(`assist-hand-${i + 1}`)}<b>${h}</b><span>${p}</span></li>`).join('')}</ul>`,
    system: () => system(lang),
    flow: () => flow(lang),
    grids: () => labelled(grids(), '1000/660', [[73, 2.6], [77.5, 26], [96.5, 33.2], [97, 71.7]], t.grid, 'low'),
    values: () => `<dl class="values"><div><dt>${t.number}</dt><dd></dd><dd>${t.value}</dd></div>${VALUES.map((v, i) => `<div><dt>${i + 6}</dt><dd><i style="background:${v ? colour(v) : '#2b2b2b'}"></i></dd><dd>${v}</dd></div>`).join('')}</dl>`,
  }[name]();
};

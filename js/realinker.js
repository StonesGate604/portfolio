/* Diagrams for Realinker, redrawn from Kevin's old page: his drawings stay pictures, words and lines are real text in both languages */
import SIZES from './sizes.js';
const W = {
  en: {
    dial: ['Virtual', 'Your view', 'Real'],
    dual: ['World A', 'World B', 'Obstacle', 'Switch to B', 'Switch to A'],
    bridge: ['Virtual', 'Real', 'The bridge is repaired', 'Found at home', 'It comes into the game'],
    hammer: ['Hammer', 'Head: strikes', 'Handle: held'],
    circle: ['Product', 'Interaction', 'Gameplay', 'Start here'],
    becomes: ['Sword blade', 'Grip', 'Flame', 'In your hands', 'In the game'],
    signal: ['Computer', 'It sends', 'First part adds', 'Second part adds', 'The computer gets back', 'position', 'type'],
    levels: ['Fire at the tree', 'Freeze the water'],
  },
  zh: {
    dial: ['虚拟', '你看到的', '现实'],
    dual: ['世界 A', '世界 B', '障碍', '切换到 B', '切换到 A'],
    bridge: ['虚拟', '现实', '桥修好了', '在家里找到', '带进游戏里'],
    hammer: ['锤子', '锤头：负责敲', '锤柄：负责握'],
    circle: ['产品', '交互', '玩法', '从这里开始'],
    becomes: ['剑刃', '手柄', '火焰', '手里', '游戏里'],
    signal: ['电脑', '发出', '第一个零件加上', '第二个零件加上', '电脑收到', '位置', '类型'],
    levels: ['用火烧掉树', '把水冻住'],
  },
};
const text = (x, y, s, c = '', a = 'start', e = '') => `<text x="${x}" y="${y}" class="${c}" text-anchor="${a}"${e && ` data-e="${e}"`}>${s}</text>`;
const tip = (x, y, a = 0, c = 'p') => `<path class="tip-${c}" d="M0 0l-10 -5v10z" transform="translate(${x} ${y}) rotate(${a})"/>`;
const floor = (y, gaps) => { let x = 0, d = ''; for (const [a, b] of gaps) { d += `M${x} ${y}H${a}l9 7l-15 5H${x}z`; x = b; } return `<path class="floor" d="${d}M${x} ${y}H900v12H${x + 14}l-20 -5z"/>`; };
const pic = (n, x, y, w) => { const [a, b] = SIZES[n]; return `<image href="assets/img/${n}.webp" x="${x}" y="${y}" width="${w}" height="${Math.round(w * b / a)}"/>`; };
const svg = (h, body, w = 900, c = '') => `<svg class="boards rl ${c}" viewBox="0 0 ${w} ${h}" role="img" aria-hidden="true">${body}</svg>`;
/* These five move. js/realinker-move.js draws every frame into the parts named with data-e */
const moving = (name, h, body, w, lang, c = '') => `<div class="rl-move ${c}" data-move="${name}">${svg(h, body, w, c)}<button type="button" class="rl-hold" data-words="${lang === 'zh' ? '暂停动画|播放动画' : 'Pause the animation|Play the animation'}" aria-label="${lang === 'zh' ? '暂停动画' : 'Pause the animation'}"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="on" d="M7 5v10M13 5v10"/><path class="off" d="M7 4.5v11l9 -5.5z"/></svg></button></div>`;
const g = (e, body = '', c = '') => `<g data-e="${e}"${c && ` class="${c}"`}>${body}</g>`;
const man = g('man', '<circle data-e="head" r="6"/><path data-e="limbs"/><path data-e="set" class="set" d="M1 -51h9"/>', 'man');
const sheet = (e, inner = '') => g(e, `<path class="sheet" d="M0 -64L120 0L0 64L-120 0Z"/>${inner}`);
const wide = s => [...s].reduce((n, c) => n + (c > '\u2e80' ? 18 : 9.6), 0);

const D = {
  dial: (t, lang) => moving('dial', 330, `<path data-e="beam" class="beam"/><g transform="translate(0 24) scale(1.3)">${pic('realinker-headset', 0, 0, 252)}<g class="knob"><ellipse cx="171.7" cy="67.9" rx="3.6" ry="7" transform="rotate(33 171.7 67.9)"/>
      ${g('more', '<path d="M171.2 54.8A10.5 10.5 0 0 1 188.6 63.5M185 57.5L187.6 65L195 62.5M199.4 55.3h10M204.4 50.3v10"/>')}${g('less', '<path d="M170.7 85.6A10.5 10.5 0 0 1 153.6 75.4M157.6 81.5L154.3 74L147 77M132 84.8h8"/>')}</g></g>
    ${sheet('real', '<path d="M-38 -4L4 -26L46 -4L4 18ZM-38 -4v20M46 -4v20M4 18v20"/>')}${sheet('sight')}${sheet('virtual', '<path d="M0 16V-6M0 -44L22 -6H-22ZM-30 22L0 6L30 22L0 38Z"/>')}
    <g class="knob"><path d="M448 122V208M442 130L448 122L454 130M442 200L448 208L454 200M443 104h10M448 99v10M443 226h10"/></g>
    ${text(716, 96, t[0], '', 'start', 'word-virtual')}${text(716, 170, t[1], 'hot', 'start', 'word-sight')}${text(716, 246, t[2], '', 'start', 'word-real')}`, 900, lang),
  dual: (t, lang) => moving('dual', 330, `${g('a', text(0, 24, t[0], 'b') + floor(120, [[330, 440]]))}${g('b', text(0, 206, t[1], 'b') + floor(300, [[70, 190], [690, 790]]))}<path class="border" d="M0 170H900"/>
    ${text(385, 100, t[2], '', 'middle', 'stop')}<path class="pow" data-e="trail" pathLength="1" d="M30 88H290V268H540V88H850"/>${text(278, 160, t[3], '', 'end', 'to-b')}${text(552, 160, t[4], '', 'start', 'to-a')}${man}`, 900, lang),
  bridge: (t, lang) => moving('bridge', 350, `${g('a', text(0, 24, t[0], 'b') + floor(120, [[390, 500]]) + `<path class="fix" data-e="fix" d="M0 1H96L112 8L106 11H-2L8 7z"/>`)}
    <path class="border" d="M0 170H900"/>${g('b', `${text(0, 216, t[1], 'b')}<path d="M480 330V240H522V330zM501 240V330M130 292H250M142 292V330M238 292V330"/>${text(110, 234, t[3], '', 'start', 'found')}`)}
    <path class="pow" data-e="down" pathLength="1" d="M350 62V318"/><path class="pow" data-e="up" pathLength="1" d="M368 318V130"/>${text(384, 214, t[4], 'hot', 'start', 'in')}${text(420, 50, t[2], '', 'start', 'done')}${text(372, 58, '?', 'b', 'start', 'ask')}
    ${man}${g('tool', '<path class="wood" d="M-4 0h8v44h-8z"/><path class="iron" d="M-18 -2h36v12h-36z"/>')}`, 900, lang),
  hammer: (t, lang) => moving('hammer', 210, `${g('handle', '<path class="wood" d="M-10.5 0h21v114h-21z"/>')}${g('head', '<path class="iron" d="M-47 -5h94v31h-94z"/>')}${g('whole', '<path class="wood" d="M-10.5 0h21v114h-21z"/><path class="iron" d="M-47 -5h94v31h-94z"/>')}
    ${g('signs', '<path d="M275 76h30M275 88h30M595 82h30M610 67v30"/>')}${text(130, 194, t[0], '', 'middle')}${text(450, 194, t[1], '', 'middle', 'word-head')}${text(750, 194, t[2], '', 'middle', 'word-handle')}`, 900, lang),
  circle: (t, lang) => {
    const arcs = ['M157 168A100 100 0 0 0 312 195', 'M343 158A100 100 0 0 0 322 56', 'M286 30A100 100 0 0 0 158 90'];
    return moving('circle', 250, `${arcs.map(d => `<path d="${d}"/>`).join('')}${tip(320, 190, -45, 'd')}${tip(315, 50, 218, 'd')}${tip(156, 98, 106, 'd')}<circle class="tip-p" cx="250" cy="125" r="5"/><path d="M10 132H88"/>${tip(96, 132, 0, 'd')}
      ${['M10 132H96', ...arcs].map((d, i) => `<path class="pow" data-e="arc-${i}" pathLength="1" d="${d}"/>`).join('')}<circle class="tip-p" data-e="dot" r="7"/>${text(10, 116, t[3])}${text(106, 138, t[0], 'b', 'start', 'word-0')}${text(326, 186, t[1], 'b', 'start', 'word-1')}${text(296, 38, t[2], 'b', 'start', 'word-2')}`, 500, lang, 'small');
  },
  becomes: t => svg(400, `${pic('realinker-becomes', 110, 40, 780)}${text(20, 120, t[0])}${text(20, 232, t[1])}${text(20, 356, t[2])}<path class="thin" d="M${20 + wide(t[0]) + 14} 115H222M${20 + wide(t[1]) + 14} 227H168M${20 + wide(t[2]) + 14} 351H106"/>${text(290, 24, t[3], 'b', 'middle')}${text(745, 24, t[4], 'b', 'middle')}`),
  signal: t => {
    const part = (x, c) => `<path class="body" d="M${x} 130h200v28h-34v10h34v28h-200v-28h34v-10h-34z"/><rect class="chip" x="${x + 62}" y="144" width="76" height="38"/>${text(x + 100, 169, c, 'b', 'middle')}`;
    const msg = (x, y, n, c) => `<text x="${x}" y="${y}" class="code">${n}<tspan class="hot">${c}</tspan></text>`;
    return svg(340, `<path d="M20 120h92v62h-92zM8 192h116"/>${text(66, 218, t[0], 'b', 'middle')}${part(190, 'a')}${part(436, 'b')}${part(682, 'c')}
      <path d="M66 120V74H290V135M314 144V74H536V135M560 144V74H782V135M806 144V74H896V270H66V238"/>${tip(290, 144, 90, 'd')}${tip(536, 144, 90, 'd')}${tip(782, 144, 90, 'd')}${tip(66, 230, -90, 'd')}
      ${text(80, 40, t[1])}${msg(80, 62, '0', '')}${text(326, 40, t[2])}${msg(326, 62, '0', '1,a:')}${text(572, 40, t[3])}${msg(572, 62, '01,a:', '2,b:')}${text(200, 302, t[4])}${msg(200, 326, '0', '1,a:2,b:3,c:')}
      ${text(450, 326, `1 = ${t[5]}, a = ${t[6]}`)}`);
  },
  levels: t => svg(470, `${pic('realinker-levels', 0, 0, 900)}${text(10, 466, t[0], 'b')}${text(570, 466, t[1], 'b')}`),
};
export const realinker = (name, lang) => D[name]((W[lang] || W.en)[name], lang);

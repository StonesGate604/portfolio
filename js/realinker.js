/* Diagrams for Realinker, redrawn from Kevin's old page: his drawings stay pictures, words and lines are real text in both languages */
import SIZES from './sizes.js';
const W = {
  en: {
    dial: ['Virtual', 'What you see', 'Real'],
    dual: ['World A', 'World B', 'Obstacle', 'Switch to B', 'Switch to A'],
    bridge: ['Virtual', 'Real', 'The bridge is repaired', 'A hammer, found at home', 'The real object comes into the game'],
    hammer: ['Hammer, for striking', 'Head: strikes', 'Handle: held'],
    circle: ['Product', 'Interaction', 'Gameplay', 'Start here'],
    becomes: ['Sword blade', 'Grip', 'Flame', 'In your hands', 'In the game'],
    signal: ['Computer', 'It sends', 'First part adds', 'Second part adds', 'The computer gets back', 'position', 'type'],
    levels: ['Fire at the tree', 'Freeze the water'],
  },
  zh: {
    dial: ['虚拟', '你看到的', '现实'],
    dual: ['世界 A', '世界 B', '障碍', '切换到 B', '切换到 A'],
    bridge: ['虚拟', '现实', '桥修好了', '在家里找到的锤子', '把真实的东西带进游戏'],
    hammer: ['锤子，用来敲', '锤头：负责敲', '锤柄：负责握'],
    circle: ['产品', '交互', '玩法', '从这里开始'],
    becomes: ['剑刃', '手柄', '火焰', '手里', '游戏里'],
    signal: ['电脑', '发出', '第一个零件加上', '第二个零件加上', '电脑收到', '位置', '类型'],
    levels: ['用火烧掉树', '把水冻住'],
  },
};
const text = (x, y, s, c = '', a = 'start') => `<text x="${x}" y="${y}" class="${c}" text-anchor="${a}">${s}</text>`;
const tip = (x, y, a = 0, c = 'p') => `<path class="tip-${c}" d="M0 0l-10 -5v10z" transform="translate(${x} ${y}) rotate(${a})"/>`;
const man = (x, y, headset) => `<g class="man" transform="translate(${x} ${y})"><circle cx="2" cy="-50" r="6"/><path d="M0 -40L-3 -22L6 -11L9 0M-3 -22L-6 -11L-13 0M0 -39L-10 -31L-11 -22M0 -39L8 -29L16 -26"/>${headset ? '<path class="set" d="M1 -51h9"/>' : ''}</g>`;
const kneel = (x, y) => `<g class="man" transform="translate(${x} ${y})"><circle cx="24" cy="-31" r="6"/><path d="M15 -26L-6 -20L0 -3L-20 -3M15 -26L18 -13L21 -2M15 -26L24 -42"/></g>`;
const hammer = (x, y, r = 0, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path class="wood" d="M-4 0h8v44h-8z"/><path class="iron" d="M-18 -2h36v12h-36z"/></g>`;
const floor = (y, gaps) => { let x = 0, d = ''; for (const [a, b] of gaps) { d += `M${x} ${y}H${a}l9 7l-15 5H${x}z`; x = b; } return `<path class="floor" d="${d}M${x} ${y}H900v12H${x + 14}l-20 -5z"/>`; };
const pic = (n, x, y, w) => { const [a, b] = SIZES[n]; return `<image href="assets/img/${n}.webp" x="${x}" y="${y}" width="${w}" height="${Math.round(w * b / a)}"/>`; };
const svg = (h, body, w = 900, c = '') => `<svg class="boards rl ${c}" viewBox="0 0 ${w} ${h}" role="img" aria-hidden="true">${body}</svg>`;

const wide = s => [...s].reduce((n, c) => n + (c > '\u2e80' ? 18 : 9.6), 0);
const D = {
  dial: t => svg(330, `${pic('realinker-dial', 0, 0, 800)}${text(780, 91, t[0])}${text(780, 172, t[1], 'hot')}${text(780, 236, t[2])}`),
  dual: t => svg(330, `${text(0, 24, t[0], 'b')}${text(0, 206, t[1], 'b')}${man(120, 118)}${floor(120, [[330, 440]])}<path class="border" d="M0 170H900"/>${man(262, 298)}${floor(300, [[70, 190], [690, 790]])}${man(720, 118)}
    ${text(385, 108, t[2], '', 'middle')}<path class="pow" d="M150 88H250V218M290 270H540V88H690"/>${tip(250, 226, 90)}${tip(698, 88)}${text(238, 160, t[3], '', 'end')}${text(552, 160, t[4])}`),
  bridge: t => svg(350, `${text(0, 24, t[0], 'b')}${text(0, 216, t[1], 'b')}${man(110, 118)}${text(142, 60, '?', 'b')}${kneel(300, 119)}${hammer(335, 48, 20, .7)}${floor(120, [[390, 500]])}<path class="fix" d="M394 121H490L506 128L500 131H392L402 127z"/>${man(760, 118)}
    <path class="border" d="M0 170H900"/><path d="M70 330V240H112V330zM91 240V330M250 292H370M262 292V330M358 292V330M640 92H690"/>${tip(698, 92, 0, 'd')}${man(190, 330, 1)}${hammer(300, 246)}
    <path class="pow" d="M138 88H190V256M300 232V142"/>${tip(190, 264, 90)}${tip(300, 134, -90)}${text(420, 98, t[2])}${text(322, 210, t[4], 'hot')}${text(390, 306, t[3])}`),
  hammer: t => svg(200, `${hammer(130, 20, 0, 2.6)}<path d="M275 76h30M275 88h30M595 82h30M610 67v30"/><path class="iron" d="M403 60h94v31h-94z"/><path class="wood" d="M740 20h21v114h-21z"/>${text(130, 180, t[0], '', 'middle')}${text(450, 180, t[1], '', 'middle')}${text(750, 180, t[2], '', 'middle')}`),
  circle: t => svg(250, `<path d="M157 168A100 100 0 0 0 312 195M343 158A100 100 0 0 0 322 56M286 30A100 100 0 0 0 158 90"/>${tip(320, 190, -45, 'd')}${tip(315, 50, 218, 'd')}${tip(156, 98, 106, 'd')}<circle class="tip-p" cx="250" cy="125" r="5"/>
    <path class="pow" d="M10 132H88"/>${tip(96, 132)}${text(10, 116, t[3])}${text(106, 138, t[0], 'b')}${text(326, 186, t[1], 'b')}${text(296, 38, t[2], 'b')}`, 500, 'small'),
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
export const realinker = (name, lang) => D[name]((W[lang] || W.en)[name]);

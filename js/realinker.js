/* Diagrams for Realinker, redrawn from Kevin's old page: shapes are flat SVG, words and lines are real text in both languages */
const W = {
  en: {
    dial: ['Virtual', 'Your view', 'Real'],
    dual: ['World A', 'World B', 'Obstacle', 'Switch to B', 'Switch to A'],
    bridge: ['Virtual', 'Real', 'The bridge is repaired', 'Found at home', 'It comes into the game'],
    hammer: ['Hammer', 'Head: strikes', 'Handle: held', 'Blade: cuts', 'Flame: burns'],
    circle: ['Product', 'Interaction', 'Gameplay', 'Start here'],
    becomes: ['Sword blade', 'Grip', 'Flame', 'In your hands', 'In the game'],
    signal: ['Computer', 'It sends', 'First part adds', 'Second part adds', 'The computer gets back', 'position', 'type'],
    levels: ['Fire at the tree', 'Freeze the water'],
  },
  zh: {
    dial: ['虚拟', '你看到的', '现实'],
    dual: ['世界 A', '世界 B', '障碍', '切换到 B', '切换到 A'],
    bridge: ['虚拟', '现实', '桥修好了', '在家里找到', '带进游戏里'],
    hammer: ['锤子', '锤头：负责敲', '手柄：负责握', '剑刃：负责切', '火焰：负责烧'],
    circle: ['产品', '交互', '玩法', '从这里开始'],
    becomes: ['剑刃', '手柄', '火焰', '手里', '游戏里'],
    signal: ['电脑', '发出', '第一个零件加上', '第二个零件加上', '电脑收到', '位置', '类型'],
    levels: ['用火烧掉树', '把水冻住'],
  },
};
const text = (x, y, s, c = '', a = 'start', e = '') => `<text x="${x}" y="${y}" class="${c}" text-anchor="${a}"${e && ` data-e="${e}"`}>${s}</text>`;
const tip = (x, y, a = 0, c = 'p') => `<path class="tip-${c}" d="M0 0l-10 -5v10z" transform="translate(${x} ${y}) rotate(${a})"/>`;
const svg = (h, body, w = 900, c = '') => `<svg class="boards rl ${c}" viewBox="0 0 ${w} ${h}" role="img" aria-hidden="true">${body}</svg>`;
/* These move, all flat. js/realinker-move.js draws every frame into the parts named with data-e.
   One idea runs through them: grey is the real side, warm colour is the virtual side, and the orange line is the border between them. */
const moving = (name, h, body, w, lang, c = '') => `<div class="rl-move ${c}" data-move="${name}">${svg(h, body, w, c)}<button type="button" class="rl-hold" data-words="${lang === 'zh' ? '暂停动画|播放动画' : 'Pause the animation|Play the animation'}" aria-label="${lang === 'zh' ? '暂停动画' : 'Pause the animation'}"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="on" d="M7 5v10M13 5v10"/><path class="off" d="M7 4.5v11l9 -5.5z"/></svg></button></div>`;
const g = (e, body = '', c = '') => `<g data-e="${e}"${c && ` class="${c}"`}>${body}</g>`;
const p = (c, d, e = '') => `<path class="${c}" d="${d}"${e && ` data-e="${e}"`}/>`;
const box = (c, x, y, w, h, r = 0, e = '') => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}"${r ? ` rx="${r}"` : ''}${e && ` data-e="${e}"`}/>`;
const disc = (c, x, y, r, e = '') => `<circle class="${c}" cx="${x}" cy="${y}" r="${r}"${e && ` data-e="${e}"`}/>`;
const clip = (id, inner) => `<clipPath id="rlc-${id}">${inner}</clipPath>`, inside = (id, body) => `<g clip-path="url(#rlc-${id})">${body}</g>`;
const man = (e = 'man') => g(e, `<circle data-e="${e}-head" r="6"/><path data-e="${e}-limbs"/><path data-e="${e}-set" class="set" d="M1 -51h9"/>`, 'man');
/* Kevin's parts: grey, a slot in each end. Each one starts at 0 and grows down */
const GRIP = 'M-28 5q0 -5 5 -5H-4V20H4V0H23q5 0 5 5V44L20 58V102L28 116V155q0 5 -5 5H4V140H-4V160H-23q-5 0 -5 -5V116L-20 102V58L-28 44Z';
const BLADE = 'M-25 7q0 -7 7 -7H18q7 0 7 7V223q0 7 -7 7H4V208H-4V230H-18q-7 0 -7 -7Z';
const can = c => p(`part ${c}`, 'M-28 7q0 -7 7 -7H-4V20H4V0H21q7 0 7 7V68q0 12 -12 12H-16q-12 0 -12 -12Z') + box('hole', -17, 30, 34, 36, 9);
const grip = p('part', GRIP) + disc('knob', 0, 72, 10), blade = p('part', BLADE);
const tube = c => box('part', 2, -20, 118, 40, 5) + `<path class="spring ${c}" d="M24 -11l9 22l9 -22l9 22l9 -22l9 22l9 -22l9 22"/>`;
const spray = box('part', 2, -20, 84, 40, 5) + p('part', 'M86 -14L122 -26V26L86 14Z') + '<path class="spring cold" d="M20 -11l9 22l9 -22l9 22l9 -22"/>';
const gun = (e = '') => `<g transform="rotate(24)">${g(`${e}hot-can`, `<g transform="translate(0 158)">${can('red')}</g>`)}${g(`${e}cold-can`, `<g transform="translate(0 158)">${can('blue')}</g>`)}<g transform="translate(0 -4)">${grip}</g></g><path class="trigger" d="M30 28q-2 22 -18 30"/>${g(`${e}hot-front`, tube('hot-c'))}${g(`${e}cold-front`, spray)}<path class="part" d="M-26 -20H2V20H26L20 34L-34 14Z"/>`;
const hills = (c, y) => p(c, `M0 ${y}V${y - 34}L70 ${y - 84}L128 ${y - 40}L196 ${y - 104}L290 ${y - 26}L352 ${y - 60}L420 ${y - 22}L520 ${y - 96}L604 ${y - 36}L668 ${y - 74}L744 ${y - 28}L820 ${y - 90}L900 ${y - 44}V${y}Z`);
const road = (c, y, h, gaps) => { let x = 0, d = ''; for (const [a, b] of gaps) { d += x ? `M${x} ${y}H${a}l-9 ${h / 3}l7 ${h / 3}l-11 ${h / 3}H${x + 12}l-8 -${h / 3}l7 -${h / 3}Z` : `M0 ${y}H${a}l-9 ${h / 3}l7 ${h / 3}l-11 ${h / 3}H0Z`; x = b; } return p(c, `${d}M${x} ${y}H900v${h}H${x + 12}l-8 -${h / 3}l7 -${h / 3}Z`); };
const tiny = (n, body) => `<div class="rl-move tiny" data-move="step-${n}"><svg class="rl" viewBox="0 0 200 200" aria-hidden="true">${clip(`t${n}`, '<rect width="200" height="200" rx="10"/>')}${inside(`t${n}`, body)}</svg></div>`;

const D = {
  dial: (t, lang) => moving('dial', 424, `${clip('visor', '<path d="M200 16H700A112 112 0 0 1 812 128V216A112 112 0 0 1 700 328H562C520 328 512 282 450 282S380 328 338 328H200A112 112 0 0 1 88 216V128A112 112 0 0 1 200 16Z"/>')}${clip('game', '<rect data-e="game" x="80" y="0" height="340" width="0"/>')}
    ${box('strap', 34, 118, 90, 108, 16)}${box('strap', 776, 118, 90, 108, 16)}
    ${inside('visor', `${box('grey1', 80, 0, 740, 340)}${box('grey3', 80, 246, 740, 94)}${box('hole', 176, 74, 112, 104)}${p('rule', 'M232 74V178M176 126H288')}
      ${p('grey4', 'M346 246V196q0 -14 14 -14t14 14v14H490V196q0 -14 14 -14t14 14v50ZM384 206v-42q0 -10 10 -10h76q10 0 10 10v42Z')}${p('grey4', 'M563 246h30v-6h-12V130h-6v110h-12ZM546 134l14 -44h36l14 44Z')}${p('grey4', 'M646 246V194h-8v-9H770v9h-8v52h-8V194H654v52Z')}
      ${inside('game', `${box('warm1', 80, 0, 740, 340)}${disc('gold', 232, 126, 54)}${p('warm2', 'M80 246V190L150 130L222 206L300 246Z')}${p('hotfill', 'M320 246L432 84L548 246Z')}${p('cream', 'M432 84L462 126L444 118L430 134L418 118L403 126Z')}${p('brown', 'M572 246V170h12v76Z')}${p('green', 'M578 60L612 120H598L624 170H532L558 120H544Z')}${box('hotdark', 80, 246, 740, 94)}${p('brown', 'M656 240l98 14l-2 9l-98 -14ZM752 240l-98 14l2 9l98 -14Z')}${g('fire', p('red', '', 'fire-1') + p('gold', '', 'fire-2'))}`)}
      ${p('seam', 'M0 0V340', 'seam')}`)}
    ${p('visor', 'M200 16H700A112 112 0 0 1 812 128V216A112 112 0 0 1 700 328H562C520 328 512 282 450 282S380 328 338 328H200A112 112 0 0 1 88 216V128A112 112 0 0 1 200 16Z')}
    <g transform="translate(450 356)">${Array.from({ length: 13 }, (_, i) => `<path class="tick" data-e="tick-${i}" d="M0 -54V-62" transform="rotate(${-120 + i * 20})"/>`).join('')}${disc('knob', 0, 0, 44)}${g('hand', '<path class="point" d="M0 -14V-36"/>')}</g>
    ${text(88, 392, t[0], 'b', 'start', 'word-virtual')}${text(812, 392, t[2], 'b', 'end', 'word-real')}`, 900, lang, 'grab'),
  dual: (t, lang) => moving('dual', 420, `${clip('up', '<path d="M0 0H900V176H0Z"/>')}${clip('down', '<path d="M0 244H900V420H0Z"/>')}
    ${box('grey1', 0, 0, 900, 210)}${hills('grey3', 210)}${road('iron', 176, 34, [[352, 508]])}<g transform="translate(900 420) rotate(180)">${box('warm1', 0, 0, 900, 210)}${hills('warm2', 210)}${road('hotfill', 176, 34, [[96, 210], [716, 840]])}</g>
    ${box('haze', 0, 0, 900, 210, 0, 'veil-a')}${box('haze', 0, 210, 900, 210, 0, 'veil-b')}${p('seam', 'M0 210H900')}${p('pulse', '', 'ring')}
    ${text(24, 42, t[0], 'b')}${text(24, 398, t[1], 'b')}${text(430, 112, t[2], '', 'middle', 'stop')}${text(0, 292, t[3], 'hot', 'end', 'to-b')}${text(0, 140, t[4], 'hot', 'end', 'to-a')}
    ${inside('up', man('a'))}${inside('down', man('b'))}`, 900, lang),
  bridge: (t, lang) => moving('bridge', 452, `${clip('over', '<path d="M0 0H900V166H0Z"/>')}${clip('under', '<path d="M0 200H900V452H0Z"/>')}
    ${box('warm1', 0, 0, 900, 200)}${hills('warm2', 200)}${road('iron', 166, 34, [[396, 540]])}${[0, 1, 2].map(i => `<rect class="hotfill" data-e="plank-${i}" x="${391 + i * 51}" y="166" width="48" height="16" rx="2"/>`).join('')}
    ${box('grey1', 0, 200, 900, 252)}${box('grey3', 0, 420, 900, 32)}${p('grey4', 'M96 420V382h-8v-10H262v10h-8v38h-8V382H104v38Z')}${box('grey4', 770, 262, 92, 158, 4)}${p('rule', 'M816 262V420M808 336v14M824 336v14')}
    ${box('haze', 0, 0, 900, 200, 0, 'veil-a')}${box('haze', 0, 200, 900, 252, 0, 'veil-b')}${p('seam', 'M0 200H900')}
    ${text(24, 40, t[0], 'b')}${text(24, 242, t[1], 'b')}${text(24, 300, t[3], 'hot', 'start', 'found')}${text(420, 330, t[4], 'hot', 'start', 'in')}${text(548, 60, t[2], 'hot', 'start', 'done')}${text(356, 72, '?', 'b', 'middle', 'ask')}
    ${inside('over', man('a') + g('tool-a', '<path class="wood" d="M-4 0h8v44h-8z"/><path class="iron" d="M-19 -3h38v14h-38z"/>'))}${inside('under', man('b') + g('tool-b', '<path class="wood" d="M-4 0h8v44h-8z"/><path class="iron" d="M-19 -3h38v14h-38z"/>'))}`, 900, lang),
  hammer: (t, lang) => moving('hammer', 440, `${box('grey1', 0, 0, 560, 392)}${box('grey3', 0, 376, 560, 16)}${p('rule', 'M584 300H890')}
    ${g('do-0', g('nail', '<path class="nail" d="M0 0V48M-11 0H11"/>') + box('wood', 388, 325, 96, 51, 3))}${g('do-1', p('rope', 'M435 0V140') + g('weight', p('rope', 'M0 140V226') + disc('iron', 0, 250, 28)))}${g('do-2', box('cream', 470, 222, 32, 154, 3) + '<path class="rope" d="M486 222V210"/>' + g('candle', p('hotfill', '', 'lit-1') + p('gold', '', 'lit-2')))}
    ${g('part-0', p('iron', 'M-50 -40H50V0H8V-14H-8V0H-50Z'))}${g('part-1', p('steel', 'M-19 0V-96L0 -132L19 -96V0H6V-16H-6V0Z'))}${g('part-2', g('jet', p('hotfill', '', 'jet-1') + p('gold', '', 'jet-2')) + `<g transform="scale(.8 -.8)">${can('red')}</g>`)}
    ${g('stick', `<g transform="translate(0 -130) scale(.8125)">${grip}</g>`)}
    ${text(280, 430, t[2], '', 'middle', 'word-handle')}${[t[1], t[3], t[4]].map((w, i) => text(750, 430, w, 'hot', 'middle', `word-${i}`)).join('')}`, 900, lang),
  circle: (t, lang) => {
    const arcs = ['M170 165A110 110 0 0 0 357.8 242.8', 'M357.8 242.8A110 110 0 0 0 357.8 87.2', 'M357.8 87.2A110 110 0 0 0 170 165'];
    const icons = [`<g transform="rotate(24) scale(.34) translate(0 -80)"><path d="${GRIP}"/></g>`, '<path class="o" d="M-13 6a18 18 0 1 1 26 0M-6 -2a8 8 0 1 1 12 0"/><path d="M-5 -6a5 5 0 0 1 10 0V8l9 3q5 2 3 8l-3 8H-7L-14 13q2 -5 9 1Z"/>', '<path d="M-20 22L-3 0L6 10L12 3L24 22ZM-4 -26H-1V2H-4ZM-1 -26L17 -19L-1 -12Z"/>'];
    return moving('circle', 330, `<circle class="track" cx="280" cy="165" r="110"/>${arcs.map((d, i) => `<path class="run" data-e="arc-${i}" pathLength="1" d="${d}"/>`).join('')}<path class="run thin-run" data-e="arc-in" pathLength="1" d="M8 165H112"/>
      ${[[170, 165], [357.8, 242.8], [357.8, 87.2]].map(([x, y], i) => `<g transform="translate(${x} ${y})">${g(`disc-${i}`, `<circle r="46"/>${icons[i]}`, 'stop')}</g>`).join('')}<circle class="lead" data-e="dot" r="12"/>
      ${text(8, 144, t[3])}${text(158, 246, t[0], 'b', 'end', 'word-0')}${text(416, 250, t[1], 'b', 'start', 'word-1')}${text(416, 95, t[2], 'b', 'start', 'word-2')}`, 560, lang, 'small');
  },
  becomes: (t, lang) => moving('becomes', 470, `${clip('hands', '<path d="M0 0H450V470H0Z"/>')}${clip('play', '<path d="M450 0H900V470H450Z"/>')}
    ${box('grey1', 0, 0, 450, 470)}${box('warm1', 450, 0, 450, 470)}
    ${inside('play', p('swoosh', '', 'swoosh') + g('sword', p('red', '', 'fl-1') + p('orangefill', '', 'fl-2') + p('cream', 'M-17 196V16L0 -10L17 16V196L0 212Z') + p('brown', 'M-9 218L-50 188L-60 201L-9 239V340H9V239L60 201L50 188L9 218Z')))}
    ${inside('hands', g('piece-0', blade) + g('piece-1', `<g transform="translate(0 232)">${grip}</g>`) + g('piece-2', `<g transform="translate(0 394)">${can('red')}</g>`))}
    ${p('seam', 'M450 0V470')}${text(24, 42, t[3], 'b')}${text(474, 42, t[4], 'b')}
    ${g('name-0', text(24, 128, t[0]) + p('lead-line', '', 'to-0'))}${g('name-1', text(24, 292, t[1]) + p('lead-line', '', 'to-1'))}${g('name-2', text(24, 404, t[2]) + p('lead-line', '', 'to-2'))}`, 900, lang),
  signal: t => {
    const part = (x, c) => `<path class="body" d="M${x} 130h200v28h-34v10h34v28h-200v-28h34v-10h-34z"/><rect class="chip" x="${x + 62}" y="144" width="76" height="38"/>${text(x + 100, 169, c, 'b', 'middle')}`;
    const msg = (x, y, n, c) => `<text x="${x}" y="${y}" class="code">${n}<tspan class="hot">${c}</tspan></text>`;
    return svg(340, `<path d="M20 120h92v62h-92zM8 192h116"/>${text(66, 218, t[0], 'b', 'middle')}${part(190, 'a')}${part(436, 'b')}${part(682, 'c')}
      <path d="M66 120V74H290V135M314 144V74H536V135M560 144V74H782V135M806 144V74H896V270H66V238"/>${tip(290, 144, 90, 'd')}${tip(536, 144, 90, 'd')}${tip(782, 144, 90, 'd')}${tip(66, 230, -90, 'd')}
      ${text(80, 40, t[1])}${msg(80, 62, '0', '')}${text(326, 40, t[2])}${msg(326, 62, '0', '1,a:')}${text(572, 40, t[3])}${msg(572, 62, '01,a:', '2,b:')}${text(200, 302, t[4])}${msg(200, 326, '0', '1,a:2,b:3,c:')}
      ${text(450, 326, `1 = ${t[5]}, a = ${t[6]}`)}`);
  },
  levels: (t, lang) => moving('levels', 604, `<g transform="translate(430 50) scale(.86)">${gun('big-')}</g>${clip('pool', '<path d="M500 500H664V548H500Z"/>')}
    ${box('warm0', 0, 262, 900, 244)}${p('brick', 'M0 262H900V276H728V352H712V276H412V352H396V276H0Z')}
    ${g('tree', p('brown', 'M-17 0Q-8 -40 -14 -66L-46 -104L-37 -110L-9 -86L-6 -128L-22 -160L-12 -164L5 -132L24 -172L33 -167L14 -116L12 -84L38 -106L44 -99L16 -58Q12 -30 21 0Z'))}${g('burn', p('red', '', 'burn-1') + p('gold', '', 'burn-2'))}
    ${p('brick', 'M0 500H500V548H664V500H900V560H0Z')}${inside('pool', box('water', 500, 508, 164, 40) + p('wave', '', 'wave') + box('ice', 500, 500, 0, 48, 0, 'ice') + p('crack', 'M526 500l12 20l-8 14M574 500l-10 16l14 20M622 500l8 18l-14 22', 'crack'))}
    ${g('goal', box('hotfill', -23, -46, 46, 46, 3))}${p('pulse', '', 'ring')}${p('mist', '', 'mist-3')}${p('mist two', '', 'mist-2')}${p('mist three', '', 'mist-1')}${[0, 1, 2, 3].map(i => disc('shot', 0, 0, 7, `shot-${i}`)).join('')}
    ${man('man')}<g data-e="held">${gun('small-')}</g>
    ${text(200, 592, t[0], 'b', 'middle', 'word-0')}${text(582, 592, t[1], 'b', 'middle', 'word-1')}`, 900, lang),
  /* The five steps in play, small and without a button of their own: they follow the one above them */
  'step-1': () => tiny(1, box('grey1', 0, 0, 200, 200) + g('bang', p('grey4', 'M-16 -150H16L12 -40H-12Z') + disc('grey4', 0, -12, 17))),
  'step-2': () => tiny(2, `${clip('s2', '<circle data-e="wipe" r="0" cx="100" cy="92"/>')}${box('warm1', 0, 0, 200, 200)}${hills('warm2', 200)}${inside('s2', box('grey1', 0, 0, 200, 200) + box('grey3', 0, 160, 200, 40) + box('hole', 18, 34, 42, 46) + p('rule', 'M39 34V80M18 57H60') + p('grey4', 'M150 160h26v-5h-10V82h-6v73h-10ZM140 84l10 -32h26l10 32Z'))}${disc('pulse', 100, 92, 0, 'edge')}<g transform="translate(100 32) scale(.84)">${grip}${disc('press', 0, 72, 10, 'press')}</g>`),
  'step-3': () => tiny(3, `${box('grey1', 0, 0, 200, 200)}${g('top', `<g transform="translate(0 -112) scale(.8 .487)">${blade}</g>`)}${g('low', `<g transform="scale(.8)">${grip}</g>`)}${p('snap', 'M-46 0H-62M46 0H62M-40 -16L-52 -26M40 -16L52 -26M-40 16L-52 26M40 16L52 26', 'snap')}`),
  'step-4': () => tiny(4, `${clip('s4', '<circle data-e="wipe" r="0" cx="100" cy="92"/>')}${box('grey1', 0, 0, 200, 200)}${box('grey3', 0, 160, 200, 40)}${box('hole', 18, 34, 42, 46)}${p('rule', 'M39 34V80M18 57H60')}${p('grey4', 'M150 160h26v-5h-10V82h-6v73h-10ZM140 84l10 -32h26l10 32Z')}${inside('s4', box('warm1', 0, 0, 200, 200) + hills('warm2', 200))}${disc('pulse', 100, 92, 0, 'edge')}<g transform="translate(100 32) scale(.84)">${grip}${disc('press', 0, 72, 10, 'press')}</g>`),
  'step-5': () => tiny(5, `${box('warm1', 0, 0, 200, 200)}${g('kick', `<g transform="translate(76 60) scale(.52)">${g('pull', '<path class="trigger hot-c" d="M24 24q-2 22 -18 30"/>')}<g transform="rotate(24)"><g transform="translate(0 146)">${can('red')}</g><g transform="translate(0 -16)">${grip}</g></g>${tube('hot-c')}<path class="part" d="M-26 -20H2V20H-10L-34 10Z"/></g>`)}${g('blast', p('red', '', 'blast-1') + p('gold', '', 'blast-2'))}`),
};
export const realinker = (name, lang) => D[name]((W[lang] || W.en)[name], lang);

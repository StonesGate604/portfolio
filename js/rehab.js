/* Drawings for the VR Rehab Table: the table at work (js/rehab-table.js moves it), the pin game to try (js/pins.js moves it) and the results of the two studies.
   The numbers are means and standard deviations from the team's paper, doi 10.1109/ICVR66534.2025.11172402. */
const W = {
  en: {
    turn: 'Hold to turn the knob', knob: 'The knob, with a spring', reads: 'The sensor sends', game: 'The game', score: 'Score',
    pads: ['2 mm bumps', '5 mm bumps', '8 mm bumps', 'Flat'], padScales: ['Comfort', 'Tactile perception', 'Bump perception'],
    set: ['VR only', 'With real view', 'With touch pad', 'With both'], setScales: ['Immersion', 'Motivation', 'Agency', 'Presence'],
    real: 'At the table', virtual: 'In the headset', look: 'Between games the headset shows the real room, and the table turns to the next tool.', drag: 'Drag, or use the arrow keys, to move the tool', pause: 'Pause the animation|Play the animation',
    tools: [['Elbow', 'Pull the handle to draw the slingshot. The spring takes it back and shoots.'], ['Both arms', 'Turn the two cranks to ride the bicycle.'], ['Forearm rotation', 'Turn the knob to send a pin at the target.'], ['Pulley', 'Pull one handle, then the other, to row the boat.'], ['Wheel', 'Turn the wheel to steer the airship.'], ['Hand grip', 'Squeeze to close the claw. Let go to drop the prize.']],
    sd: 'standard deviation', sus: 'System Usability Scale, out of 100', susParts: ['Overall', 'Usability', 'Learnability'],
  },
  zh: {
    turn: '按住，转动把手', knob: '带弹簧的把手', reads: '传感器发出', game: '游戏', score: '得分',
    pads: ['2 毫米凸点', '5 毫米凸点', '8 毫米凸点', '平面'], padScales: ['舒适度', '触觉感受', '凸点感受'],
    set: ['只有 VR', '加真实画面', '加触觉垫', '两者都加'], setScales: ['沉浸感', '动力', '掌控感', '临场感'],
    real: '在桌前', virtual: '在头显里', look: '两个游戏之间，头显显示真实的房间，桌面转到下一件器具。', drag: '拖动，或按方向键，移动器具', pause: '暂停动画|播放动画',
    tools: [['肘部', '拉握把，拉开弹弓。弹簧把握把带回去，球就射出去。'], ['双臂', '转动两个摇把，自行车就往前骑。'], ['前臂旋转', '转动把手，一根针飞向靶子。'], ['拉绳', '左右手轮流拉，划船前进。'], ['转盘', '转动转盘，控制飞艇的方向。'], ['握力', '握紧，爪子合上；松手，奖品掉下来。']],
    sd: '标准差', sus: '系统可用性量表，满分 100', susParts: ['总分', '可用性', '易学性'],
  },
};
const PADS = [[[1.64, .89], [1.54, 1.17], [1.29, .99], [1.06, 1.05]], [[1.51, .84], [1.45, 1.35], [1.15, 1.38], [1.02, .95]], [[.90, .93], [1.21, 1.49], [1.38, .55], [-1.31, 1.60]]];
const SETS = [[[1.54, .89], [1.71, .78], [1.98, .67], [1.73, .91]], [[1.70, .83], [1.81, .85], [2.00, .76], [1.80, .72]], [[2.10, .72], [2.06, .87], [2.19, .75], [2.15, .86]], [[1.18, .76], [1.16, .73], [1.38, .66], [1.32, .56]]];
const SUS = [[72.3, 9.2], [72.9, 9.8], [69.8, 11.3]];

const say = (v, d = 2) => v.toFixed(d).replace('-', '−');
/* One scale: a line for each condition, a dot at the mean, a bar one standard deviation to each side */
const scale = (title, names, rows, [lo, hi], hot, sd, d = 2) => {
  const x = v => ((Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo) * 100).toFixed(1);
  return `<section><h3>${title}</h3><ul>${rows.map(([m, s], i) => `<li${hot.includes(i) ? ' class="hot"' : ''} tabindex="0"><span>${names[i]}</span><div><i style="left:${x(m - s)}%;right:${(100 - x(m + s)).toFixed(1)}%"></i><b style="left:${x(m)}%"></b></div><em>${say(m, d)}<small>${sd} ${s.toFixed(d)}</small></em></li>`).join('')}</ul>
    <p aria-hidden="true"><span>${say(lo, 0)}</span>${lo < 0 ? '<span>0</span>' : ''}<span>${hi}</span></p></section>`;
};

const pins = w => `<div class="pins" data-pins>
  <div class="turner"><p>${w.knob}</p><svg viewBox="-110 -110 220 220" aria-hidden="true"><circle class="soft" r="92"/><path class="arc" d="M-61.7 -73.5A96 96 0 0 1 61.7 -73.5"/><g data-e="knob"><circle class="knob" r="74"/><circle cx="0" cy="-48" r="9" class="mark"/><circle cx="-22" cy="12" r="5"/><circle cx="22" cy="12" r="5"/></g></svg><button type="button">${w.turn}</button></div>
  <div class="reads"><p>${w.reads}</p><ol><li>0</li><li>1</li><li>2</li></ol></div>
  <div class="range"><p>${w.game}</p><svg viewBox="-150 -120 300 330" aria-hidden="true"><path class="post" d="M-7 60V150H7V60M-150 172H150"/><g data-e="disc"><circle class="disc" r="78"/><circle class="disc in" r="50"/><circle class="disc in" r="22"/><circle r="4"/><g data-e="stuck"></g></g><path class="box" d="M-26 150H26V200H-26Z"/><circle data-e="lamp" class="lamp" cy="175" r="9"/><g data-e="pin" class="pin" style="visibility:hidden"><path d="M0 0V34"/><circle cy="38" r="5"/></g></svg><p class="score" role="status">${w.score} <b>0</b></p></div></div>`;

const table = w => `<div class="rt" data-table><svg data-e="stage" viewBox="0 0 900 480" tabindex="0" role="group" aria-label="${w.drag}"><defs><clipPath id="rt-clip"><rect data-e="clip" width="0" height="0"/></clipPath></defs>
  <rect width="900" height="800" fill="#efefed"/><g data-e="place"><g data-e="disc"></g><g data-e="arms"></g><path d="M-62 428H62" stroke="#2b2b2b" stroke-width="62" stroke-linecap="round"/><circle cy="418" r="37" fill="#2b2b2b" stroke="#efefed" stroke-width="5"/><rect data-e="lens" x="-27" y="377" width="54" height="17" rx="8" fill="#fbfbfa"/></g><text data-e="real">${w.real}</text>
  <g clip-path="url(#rt-clip)"><g data-e="world"><g data-e="scene"></g></g><text data-e="game">${w.virtual}</text></g><path data-e="edge" stroke="#e05b32" stroke-width="5"/></svg>
  <div class="rt-tools">${w.tools.map(([h, d], i) => `<button type="button" data-tool="${i}" data-does="${d}" aria-pressed="${!i}">${h}</button>`).join('')}</div><p class="rt-does" data-e="does" data-look="${w.look}"></p>
  <button type="button" class="rl-hold" data-words="${w.pause}"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="on" d="M7 5v10M13 5v10"/><path class="off" d="M7 4.5v11l9 -5.5z"/></svg></button></div>`;

export const rehab = (name, lang) => {
  const w = W[lang] || W.en;
  return {
    pins: () => pins(w), table: () => table(w),
    pads: () => `<div class="scales of-3">${w.padScales.map((t, i) => scale(t, w.pads, PADS[i], [-3, 3], [0], w.sd)).join('')}</div>`,
    sets: () => `<div class="scales">${w.setScales.map((t, i) => scale(t, w.set, SETS[i], [0, 3], [2, 3], w.sd)).join('')}</div>`,
    sus: () => `<div class="scales one">${scale(w.sus, w.susParts, SUS, [0, 100], [0], w.sd, 1)}</div>`,
  }[name]();
};

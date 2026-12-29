/* Drawings for the VR Rehab Table: the pin game to try (js/pins.js moves it) and the results of the two studies.
   The numbers are means and standard deviations from the team's paper, doi 10.1109/ICVR66534.2025.11172402. */
const W = {
  en: {
    turn: 'Hold to turn the knob', knob: 'The knob, with a spring', reads: 'The sensor sends', game: 'The game', score: 'Score',
    pads: ['2 mm bumps', '5 mm bumps', '8 mm bumps', 'Flat'], padScales: ['Comfort', 'Tactile perception', 'Bump perception'],
    set: ['VR only', 'With real view', 'With touch pad', 'With both'], setScales: ['Immersion', 'Motivation', 'Agency', 'Presence'],
    sd: 'standard deviation', sus: 'System Usability Scale, out of 100', susParts: ['Overall', 'Usability', 'Learnability'],
  },
  zh: {
    turn: '按住，转动把手', knob: '带弹簧的把手', reads: '传感器发出', game: '游戏', score: '得分',
    pads: ['2 毫米凸点', '5 毫米凸点', '8 毫米凸点', '平面'], padScales: ['舒适度', '触觉感受', '凸点感受'],
    set: ['只有 VR', '加真实画面', '加触觉垫', '两者都加'], setScales: ['沉浸感', '动力', '掌控感', '临场感'],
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

export const rehab = (name, lang) => {
  const w = W[lang] || W.en;
  return {
    pins: () => pins(w),
    pads: () => `<div class="scales of-3">${w.padScales.map((t, i) => scale(t, w.pads, PADS[i], [-3, 3], [0], w.sd)).join('')}</div>`,
    sets: () => `<div class="scales">${w.setScales.map((t, i) => scale(t, w.set, SETS[i], [0, 3], [2, 3], w.sd)).join('')}</div>`,
    sus: () => `<div class="scales one">${scale(w.sus, w.susParts, SUS, [0, 100], [0], w.sd, 1)}</div>`,
  }[name]();
};

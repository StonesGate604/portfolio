/* Stack Anyway's two diagrams: how the product is organised, and what happens to one request. Checked against the prototype on 30 Dec 2026.
   Black lines are always there; orange means it appears for a request, or goes back because of a correction. */
const box = (x, y, w, a, b = '', cls = '') => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${b ? 66 : 44}"/><text class="b" x="${x + 14}" y="${y + 28}">${a}</text>${b ? `<text x="${x + 14}" y="${y + 49}">${b}</text>` : ''}`;
const TURN = { right: 0, down: 90, left: 180, up: -90 };
const tip = (x, y, to = 'right', cls = 'tip-d') => `<path class="${cls}" d="M0 0l-9 -4.5v9z" transform="translate(${x} ${y}) rotate(${TURN[to]})"/>`;
const text = (x, y, t, cls = '') => `<text class="${cls}" x="${x}" y="${y}">${t}</text>`;
const frame = (h, s) => `<svg class="boards stack" viewBox="0 0 1000 ${h}" role="img" aria-hidden="true">${s}</svg>`;

const MAP = {
  en: { out: 'Outside a project', in: 'Inside a project', all: ['All projects', 'The product opens here'], more: [['Community', 'Modules, kits, lessons'], ['Store', 'Finished devices, parts'], ['Trash', 'Deleted projects']],
    always: 'In all three spaces', tools: ['Chat with Stacky', 'Search', 'Versions'],
    cols: [['Whiteboard', 'Think it through', ['Notes', 'Requirements', 'Storyboard', 'User flows']], ['Workbench', 'Build and check', ['Structure', 'Circuit', 'Firmware']], ['Delivery', 'Hand it over', ['Slides', 'Video', 'Assembly', 'User guide', 'Production']]],
    device: 'Device', keys: ['Always there', 'Appears when a request needs it'] },
  zh: { out: '项目之外', in: '一个项目里面', all: ['全部项目', '打开产品就在这里'], more: [['社区', '模块、套件、教程'], ['商城', '成品设备、零件'], ['回收站', '删掉的项目']],
    always: '三个空间都能用', tools: ['和小栈对话', '搜索', '版本'],
    cols: [['白板', '把想法想清楚', ['便签', '需求', '故事板', '用户流程']], ['工作台', '做出来，再检查', ['结构', '电路', '固件']], ['交付', '交到别人手里', ['演示文稿', '视频', '装配说明', '使用说明', '生产资料']]],
    device: '整机', keys: ['一直都在', '需要时才出现'] },
};
const map = lang => {
  const t = MAP[lang] || MAP.en, X = [284, 520, 756], W = 220;
  return frame(520, `${text(0, 18, t.out)}${box(1, 36, 204, ...t.all)}${t.more.map((m, i) => box(1, 126 + i * 82, 204, ...m)).join('')}
    <path d="M205 69H257"/>${tip(266, 69)}<rect class="ring" x="266" y="1" width="733" height="458"/>${text(284, 28, t.in)}
    ${t.tools.map((n, i) => box(X[i], 47, W, n)).join('')}${text(284, 112, t.always)}
    ${t.cols.map(([a, b, list], i) => box(X[i], 134, W, a, b) + (i === 1
      ? `<path d="M${X[i] + 14} 200V398M${X[i] + 14} 236H${X[i] + 32}"/>${box(X[i] + 32, 214, W - 32, t.device)}` + list.map((n, j) => `<path class="pow" d="M${X[i] + 14} ${290 + j * 54}H${X[i] + 32}"/>${box(X[i] + 32, 268 + j * 54, W - 32, n, '', 'dash')}`).join('')
      : list.map((n, j) => `<path d="M${X[i] + 14} ${200 + (j ? 30 + (j - 1) * 40 : 0)}V${230 + j * 40}H${X[i] + 26}"/>${text(X[i] + 36, 235 + j * 40, n)}`).join(''))).join('')}
    <path d="M266 495H294"/>${text(304, 500, t.keys[0])}<path class="pow dash" d="M450 495H478"/>${text(488, 500, t.keys[1])}`);
};

const FLOW = {
  en: { lanes: ['You', 'Stacky', 'Specialists', 'Project'], ask: ['Ask for a change', 'In your own words'], split: ['Split the work', 'One task card each'], team: ['Structure', 'Circuit', 'Firmware', 'Cost'], collect: ['Collect the answers', 'As a preview'],
    judge: ['Compare and judge', 'Before and after'], fix: 'Correct it', apply: 'Apply', drop: ['Discard', 'Nothing changes'], save: ['Change applied', 'Source is kept'], out: ['Delivery', 'Shows what and why'] },
  zh: { lanes: ['你', '小栈', '专家', '项目'], ask: ['提出改动', '用自己的话说'], split: ['分配任务', '每人一张任务卡'], team: ['结构', '电路', '固件', '成本'], collect: ['汇总结果', '先放在预览里'],
    judge: ['对比，判断', '改动前和改动后'], fix: '纠正', apply: '应用', drop: ['放弃', '什么都不变'], save: ['改动生效', '记下是哪句话引起的'], out: ['交付', '改了什么，为什么'] },
};
const flow = lang => {
  const t = FLOW[lang] || FLOW.en, Y = i => i * 108 + 21;
  return frame(434, `${t.lanes.map((n, i) => `${i ? `<path class="ring" d="M0 ${i * 108}H1000"/>` : ''}${text(0, i * 108 + 59, n, 'b')}`).join('')}
    ${box(120, Y(0), 180, ...t.ask)}${box(120, Y(1), 180, ...t.split)}${box(430, Y(1), 190, ...t.collect)}${box(430, Y(0), 190, ...t.judge)}
    <rect class="ring" x="110" y="240" width="520" height="60"/>${t.team.map((n, i) => box(120 + i * 127, Y(2) + 11, 119, n)).join('')}
    <path d="M210 87V120M210 195V231M525 240V204M525 129V96"/>${tip(210, 129, 'down')}${tip(210, 240, 'down')}${tip(525, 195, 'up')}${tip(525, 87, 'up')}
    <path class="pow" d="M430 54H340V162H309"/>${tip(300, 162, 'left', 'tip-p')}${text(350, 86, t.fix, 'hot')}
    <path d="M620 54H811M724 54V336M808 378H821"/>${tip(820, 54)}${tip(724, 345, 'down')}${tip(830, 378)}${text(736, 166, t.apply, 'b')}
    ${text(830, 50, t.drop[0], 'b')}${text(830, 71, t.drop[1])}${box(640, Y(3), 168, ...t.save)}${box(830, Y(3), 168, ...t.out)}`);
};

/* Why the product exists: the order in which RoboCam was built, and what had to be done again */
const WHY = {
  en: [['Idea', 'A sketch'], ['First prototype', 'On an Arduino'], ['Shell and structure', 'Designed next'], ['Circuit board', 'Came last'], 'Do it again, around the new board'],
  zh: [['想法', '画草图'], ['第一个原型', '用 Arduino 跑通'], ['外壳和结构', '接着设计'], ['电路板', '最后才做'], '围着新的板子重做一遍'],
};
const why = lang => {
  const t = WHY[lang] || WHY.en, X = i => 1 + i * 266;
  return frame(140, `${[0, 1, 2, 3].map(i => box(X(i), 1, 200, ...t[i]) + (i < 3 ? `<path d="M${X(i) + 200} 34H${X(i) + 257}"/>${tip(X(i) + 266, 34)}` : '')).join('')}
    <path class="pow" d="M899 67V104H633V76"/>${tip(633, 67, 'up', 'tip-p')}<text class="hot" x="766" y="128" text-anchor="middle">${t[4]}</text>`).replace('boards stack', 'boards stack across') +
    `<svg class="boards stack down" viewBox="0 0 340 424" aria-hidden="true">${[0, 1, 2, 3].map(i => box(1, 1 + i * 110, 200, ...t[i]) + (i < 3 ? `<path d="M101 ${67 + i * 110}V${102 + i * 110}"/>${tip(101, 111 + i * 110, 'down')}` : '')).join('')}
    <path class="pow" d="M201 364H240V254H210"/>${tip(201, 254, 'left', 'tip-p')}<foreignObject x="250" y="262" width="90" height="100"><p>${t[4]}</p></foreignObject></svg>`;   // on a phone, from top to bottom
};

export const stack = (name, lang) => ({ map, flow, why })[name](lang);

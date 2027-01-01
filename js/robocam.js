/* RoboCam's next version, still a design: who does what, the eyes with more dots, and how it holds on to a monitor.
   The dot patterns are drawn here to compare the two grids; they are not photos of a working face. */

const tip = (x, y, a = 0, c = 'd') => `<path class="tip-${c}" d="M0 0l-9 -4.5v9z" transform="translate(${x} ${y}) rotate(${a})"/>`;

const box = (x, y, w, h, a, b) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"/><text class="b" x="${x + 16}" y="${y + 29}">${a}</text><text x="${x + 16}" y="${y + 50}">${b}</text>`;
const small = (x, y, w, a, b) => `<rect x="${x}" y="${y}" width="${w}" height="58"/><text class="b" x="${x + 12}" y="${y + 25}">${a}</text><text x="${x + 12}" y="${y + 45}">${b}</text>`;

/* The second version's two boards, upright for a phone; the wide drawing is in js/diagrams.js */
const boards = zh => `<svg class="boards small-only" viewBox="0 0 360 590" role="img" aria-hidden="true"><rect class="ring" x="20" y="96" width="339" height="200"/><text x="32" y="120">${zh ? '主控板' : 'Main control board'}</text>
  ${small(32, 1, 145, zh ? '电脑' : 'Computer', 'USB-C')}${small(199, 1, 148, zh ? '5 V 电源' : '5 V power', zh ? '圆形电源接口' : 'DC jack')}
  ${small(32, 134, 145, zh ? 'USB 集线器' : 'USB hub', 'CH334R')}${small(199, 134, 148, zh ? '电源分路' : 'Power branches', zh ? '各有保险丝' : 'One fuse each')}${small(32, 222, 145, zh ? '控制器' : 'Controller', 'XIAO ESP32-S3')}
  ${small(76, 338, 226, zh ? '摄像头' : 'Camera', zh ? 'OV5693，500 万像素' : 'OV5693, 5 MP')}${small(76, 426, 226, zh ? '舵机' : 'Servos', zh ? 'SC09，共用一条数据线' : 'SC09, one shared line')}${small(76, 514, 226, zh ? '脸部灯板' : 'Face board', zh ? '72 颗 LED' : '72 LEDs')}
  <path d="M168 59V125M104 192V213M32 163H8V367H67M48 280V543H67M48 455H67"/><path class="pow" d="M273 59V125M330 192V543H311M330 455H311"/>
  ${tip(168, 134, 90)}${tip(104, 222, 90)}${tip(76, 367)}${tip(76, 455)}${tip(76, 543)}${tip(273, 134, 90, 'p')}${tip(302, 455, 180, 'p')}${tip(302, 543, 180, 'p')}</svg>`;

const split = zh => {
  return `<svg class="boards wide-only" viewBox="0 0 900 400" role="img" aria-hidden="true">
    <rect class="ring" x="1" y="20" width="226" height="360"/><text x="19" y="52">${zh ? '电脑' : 'Computer'}</text>
    ${box(19, 76, 190, 68, zh ? '听懂' : 'Understands', zh ? '把语音变成文字' : 'Turns speech into text')}${box(19, 181, 190, 68, zh ? '思考' : 'Thinks', zh ? 'Claude 或 Codex' : 'Claude or Codex')}${box(19, 286, 190, 68, zh ? '说话' : 'Speaks', zh ? '用电脑自己的喇叭' : 'With its own speaker')}
    <rect class="ring" x="414" y="20" width="485" height="360"/><text x="432" y="52">RoboCam</text>
    ${box(432, 76, 200, 68, zh ? 'USB 集线器' : 'USB hub', zh ? '合并摄像头和控制器' : 'Joins camera and chip')}${box(432, 286, 200, 68, zh ? '控制器' : 'Controller', zh ? 'ESP32-S3，在头里' : 'ESP32-S3, in the head')}
    ${box(697, 76, 184, 68, zh ? '看' : 'Sees', zh ? '摄像头' : 'Camera')}${box(697, 181, 184, 68, zh ? '听' : 'Hears', zh ? '两颗麦克风' : 'Two microphones')}${box(697, 286, 184, 68, zh ? '表达' : 'Responds', zh ? '三个电机，两只眼睛' : 'Three motors, two eyes')}
    <path d="M236 110H423M697 110H641M532 153V277M664 215H697M664 215V305H641M632 335H688"/><path class="pow" d="M227 128H423"/>
    ${tip(227, 110, 180)}${tip(432, 110)}${tip(432, 128, 0, 'p')}${tip(632, 110, 180)}${tip(532, 144, -90)}${tip(532, 286, 90)}${tip(632, 305, 180)}${tip(697, 335)}
    <text x="320" y="98" text-anchor="middle">USB-C</text></svg>
    <svg class="boards small-only" viewBox="0 0 360 600" role="img" aria-hidden="true"><rect class="ring" x="1" y="1" width="358" height="240"/><text x="14" y="26">${zh ? '电脑' : 'Computer'}</text>
    ${small(14, 38, 332, zh ? '听懂' : 'Understands', zh ? '把语音变成文字' : 'Turns speech into text')}${small(14, 104, 332, zh ? '思考' : 'Thinks', zh ? 'Claude 或 Codex' : 'Claude or Codex')}${small(14, 170, 332, zh ? '说话' : 'Speaks', zh ? '用电脑自己的喇叭' : 'With its own speaker')}
    <rect class="ring" x="1" y="310" width="358" height="289"/><text x="14" y="335">RoboCam</text><text x="206" y="280">USB-C</text>
    ${small(14, 348, 332, zh ? 'USB 集线器' : 'USB hub', zh ? '合并摄像头和控制器' : 'Joins camera and chip')}${small(14, 438, 150, zh ? '看' : 'Sees', zh ? '摄像头' : 'Camera')}${small(196, 438, 150, zh ? '控制器' : 'Controller', 'ESP32-S3')}
    ${small(14, 528, 150, zh ? '听' : 'Hears', zh ? '两颗麦克风' : 'Two microphones')}${small(196, 528, 150, zh ? '表达' : 'Responds', zh ? '电机和眼睛' : 'Motors and eyes')}
    <path d="M172 250V339M89 438V415M271 415V429M164 557H180V467H187M271 496V519"/><path class="pow" d="M190 241V339"/>
    ${tip(172, 241, -90)}${tip(172, 348, 90)}${tip(190, 348, 90, 'p')}${tip(89, 406, -90)}${tip(271, 406, -90)}${tip(271, 438, 90)}${tip(196, 467)}${tip(271, 528, 90)}</svg>`;
};

/* One eye each, lit dots marked with # */
const EYES = {
  done: [
    ['......', '..##..', '.#..#.', '#....#', '......', '......'],
    ['.............', '.............', '.............', '....#####....', '...#######...', '..###...###..', '.###.....###.', '.##.......##.', '.##.......##.', '.............', '.............', '.............', '.............']],
  ask: [
    ['..##..', '.#..#.', '...#..', '..#...', '......', '..#...'],
    ['.............', '....#####....', '...#######...', '...##...##...', '........##...', '.......###...', '......###....', '.....###.....', '.....##......', '.............', '.....##......', '.....##......', '.............']],
};
const face = (pattern, y, x, next) => {
  const n = pattern.length, side = 120, step = side / n, r = step * (next ? .3 : .34);
  const eye = left => pattern.map((row, j) => [...row].map((c, i) => `<circle${c === '#' ? ' class="lit"' : ''} cx="${(left + (i + .5) * step).toFixed(1)}" cy="${(y + 22 + (j + .5) * step).toFixed(1)}" r="${r.toFixed(1)}"/>`).join('')).join('');
  return `<g class="face${next ? ' next' : ''}"><rect x="${x}" y="${y}" width="390" height="164" rx="12"/>${eye(x + 28)}${eye(x + 242)}<circle class="lens" cx="${x + 195}" cy="${y + 54}" r="13"/></g>`;
};
/* Two columns, or on a phone one column with the finer grid below */
const eyes = zh => {
  const grids = zh ? ['第二版：每只眼睛 6 × 6', '新版：每只眼睛 13 × 13'] : ['Second version: 6 × 6 per eye', 'Next version: 13 × 13 per eye'];
  const count = zh ? ['72 颗彩色 LED', '338 颗白色 LED'] : ['72 colour LEDs', '338 white LEDs'];
  const both = (i, x, y) => `<text class="b" x="${x}" y="${y}">${grids[i]}</text>${face(EYES.done[i], y + 18, x, i)}${face(EYES.ask[i], y + 208, x, i)}<text x="${x}" y="${y + 402}">${count[i]}</text>`;
  return `<svg class="boards wide-only" viewBox="0 0 900 440" role="img" aria-hidden="true"><text x="0" y="128">${zh ? '做完了' : 'Done'}</text><text x="0" y="318">${zh ? '没听懂' : 'Confused'}</text>${both(0, 80, 24)}${both(1, 510, 24)}</svg>
    <svg class="boards small-only" viewBox="0 0 390 900" role="img" aria-hidden="true">${both(0, 0, 24)}${both(1, 0, 484)}</svg>`;
};

/* From the side, screen to the left, 4 units to a millimetre; the head is only an outline. On a phone the names become a numbered list. */
const clamp = zh => {
  const names = zh ? [['头', '全部主要电路都在里面'], ['左右转头的电机', ''], ['带阻尼的铰链', ''], ['后臂，55 mm', '顶住显示器背面'], ['防滑垫', ''], ['前唇，3.5 mm', '钩住上边框'], ['显示器', '上沿厚 5 到 40 mm']]
    : [['Head', 'Holds all the main electronics'], ['Motor for turning', ''], ['Hinge with friction', ''], ['Rear arm, 55 mm', 'Presses on the back'], ['Rubber pad', ''], ['Front lip, 3.5 mm', 'Hooks over the frame'], ['Monitor', 'Top edge 5 to 40 mm thick']];
  const art = `<g class="solid"><path class="pale" d="M330 254H418V560H330z"/><path class="screen" d="M330 272V560"/>
    <path class="body" d="M548 232l14 10L441 434l-15 -9z"/><path class="body" d="M314 230H555V250H322V268H314z"/><circle class="body" cx="555" cy="240" r="13"/>
    <path class="pad" d="M322 250H540V254H326V268H322zM418 408h10v36h-10z"/>
    <path class="body" d="M372 190h76v40h-76z"/><path class="head" d="M300 54h190l26 22v92l-26 22H322l-22 -22z"/><path class="front" d="M300 62v98"/></g>
    <path class="go" d="M592 262A100 100 0 0 1 548 356"/>${tip(546, 357, 154, 'p')}`;
  const at = [[650, 116], [650, 208], [650, 246], [650, 396], [650, 471], [240, 253], [240, 516]];
  const dots = [[408, 122], [410, 210], [555, 240], [492, 340], [446, 462], [292, 250], [374, 500]];
  return `<svg class="boards wide-only" viewBox="34 40 826 524" role="img" aria-hidden="true">${art}<path class="rule" d="M516 120H640M448 204H640M568 240H640M500 342L530 400H640M426 430L450 466H640M314 257H250M330 520H250"/>
    ${names.map(([a, b], i) => { const [x, y] = at[i], end = x < 300 ? ' text-anchor="end"' : ''; return `<text class="b" x="${x}" y="${y}"${end}>${a}</text>${b ? `<text x="${x}" y="${y + 21}"${end}>${b}</text>` : ''}`; }).join('')}</svg>
    <div class="small-only"><svg class="boards" viewBox="270 44 350 516" aria-hidden="true">${art}${dots.map(([x, y], i) => `<circle class="num" cx="${x}" cy="${y}" r="12"/><text class="b" x="${x}" y="${y + 5.5}" text-anchor="middle">${i + 1}</text>`).join('')}</svg>
    <ol class="named">${names.map(([a, b]) => `<li><b>${a}</b>${b ? ` <span>${b}</span>` : ''}</li>`).join('')}</ol></div>`;
};

export const robocam = (name, lang) => ({ boards, split, eyes, clamp })[name](lang === 'zh');

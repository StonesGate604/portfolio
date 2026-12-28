/* How Sustainable Memory works, after the flow chart on Kevin's old site. Every step of the original is here; the words are real text in both languages. */
const T = {
  en: { user: 'User', object: 'Object', camera: 'Camera', stream: 'Live image', computer: 'Computer', results: 'Result', info: 'Object info', audio: 'Audio', remix: 'Audio remix', text: 'Styled text',
    device: 'Device', rotation: 'Rotation', speaker: 'Speaker', music: 'Music', printer: 'Printer', receipt: 'Receipt',
    show: 'shows', capture: 'is captured', make: 'makes', input: 'goes into', detect: 'detects', match: 'matches', mix: 'mixes', start: 'starts', turn: 'turns', play: 'plays', print: 'prints', reply: 'What the user sees, hears and takes away', groups: ['Input', 'Process', 'Output'] },
  zh: { user: '使用者', object: '物件', camera: '摄像头', stream: '实时画面', computer: '电脑', results: '识别结果', info: '物件信息', audio: '音频', remix: '混音', text: '风格化文字',
    device: '装置', rotation: '转动', speaker: '音箱', music: '音乐', printer: '打印机', receipt: '小票',
    show: '展示', capture: '被拍下', make: '生成', input: '输入', detect: '识别', match: '匹配', mix: '混合', start: '启动', turn: '输出', play: '播放', print: '打印', reply: '使用者看到、听到、拿到的回应', groups: ['输入', '处理', '输出'] },
};
const MACHINES = ['camera', 'computer', 'device', 'speaker', 'printer'];

export const flow = lang => {
  const t = T[lang];
  const draw = (cls, w, h, bw, at, r, lines, words) => {
    const node = ([id, [x, y]]) => (id === 'user' ? `<circle class="on" cx="${x}" cy="${y}" r="${r}"/>` : `<rect x="${x - bw(id) / 2}" y="${y - 17}" width="${bw(id)}" height="34" rx="${MACHINES.includes(id) ? 17 : 0}"/>`) + `<text x="${x}" y="${y}">${t[id]}</text>`;
    /* A line runs through its points and ends in a tip that points the way the last piece goes */
    const line = ([pts, dashed]) => {
      const [[ax, ay], [bx, by]] = pts.slice(-2), a = Math.atan2(by - ay, bx - ax) * 180 / Math.PI;
      return `<path${dashed ? ' class="back"' : ''} d="M${pts.map(p => p.join(' ')).join('L')}"/><path class="tip" d="M0 0L-8-4V4Z" transform="translate(${bx} ${by}) rotate(${a})"/>`;
    };
    return `<svg class="flow ${cls}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${lines.map(line).join('')}${Object.entries(at).map(node).join('')}${words.map(([word, x, y, c = 'verb']) => `<text class="${c}" x="${x}" y="${y}">${word}</text>`).join('')}</svg>`;
  };

  /* Wide: input down the left side, process along the bottom, output on top */
  const X = [300, 474, 648, 822, 996, 1170], row = 430, B = 108, wide = {
    user: [80, 60], object: [80, 165], camera: [80, 255], stream: [80, 345], computer: [X[0], row], results: [X[1], row], info: [X[2], row], audio: [X[3], row], remix: [X[4], row], text: [X[5], row],
    device: [X[1], 230], rotation: [X[1], 60], speaker: [X[4], 230], music: [X[4], 60], printer: [X[5], 230], receipt: [X[5], 60],
  };
  const down = (x, a, b) => [[[x, a], [x, b]]], mid = (a, b) => (X[a] + X[b]) / 2;
  const w = draw('wide', 1246, 490, () => B, wide, 38, [
    down(80, 98, 148), down(80, 182, 238), down(80, 272, 328), [[[80, 362], [80, row], [X[0] - B / 2, row]]],
    ...X.slice(1).map((x, i) => [[[X[i] + B / 2, row], [x - B / 2, row]]]), [[[X[1], row + 17], [X[1], row + 42], [X[3], row + 42], [X[3], row + 17]]],
    ...[1, 4, 5].flatMap(i => [down(X[i], row - 17, 247), down(X[i], 213, 77)]),
    [[[X[5] - B / 2, 60], [X[4] + B / 2, 60]], 1], [[[X[4] - B / 2, 60], [X[1] + B / 2, 60]], 1], [[[X[1] - B / 2, 60], [118, 60]], 1],
  ], [
    [t.show, 122, 123], [t.capture, 126, 210], [t.make, 122, 300], [t.input, 160, row - 14],
    [t.detect, mid(0, 1), row - 14], [t.make, mid(1, 2), row - 14], [t.match, mid(2, 3), row - 14], [t.mix, mid(3, 4), row - 14], [t.make, mid(4, 5), row - 14],
    [t.start, X[1] + 32, 330], [t.input, X[4] + 40, 330], [t.input, X[5] + 40, 330], [t.turn, X[1] + 30, 145], [t.play, X[4] + 30, 145], [t.print, X[5] + 32, 145], [t.reply, 735, 40],
  ]);

  /* Tall, for phones: everything in one column, the outputs to the right of the step that starts them */
  const chain = ['user', 'object', 'camera', 'stream', 'computer', 'results', 'info', 'audio', 'remix', 'text'], Y = i => 40 + i * 76, tall = Object.fromEntries(chain.map((id, i) => [id, [84, Y(i)]]));
  const outs = [['device', 'rotation', 5], ['speaker', 'music', 8], ['printer', 'receipt', 9]];
  outs.forEach(([a, b, i]) => { tall[a] = [208, Y(i)]; tall[b] = [306, Y(i)]; });
  const s = draw('tall', 360, Y(9) + 24, id => outs.flat().includes(id) ? 72 : 116, tall, 32, [
    ...chain.slice(1).map((_, i) => down(84, Y(i) + (i ? 17 : 32), Y(i + 1) - 17)), [[[26, Y(5)], [10, Y(5)], [10, Y(7)], [26, Y(7)]]],
    ...outs.flatMap(([, , i]) => [[[[142, Y(i)], [172, Y(i)]]], [[[244, Y(i)], [270, Y(i)]]]]),
    ...outs.slice(1).map(([, , i]) => [[[342, Y(i)], [354, Y(i)], [354, Y(i) - 20]], 1]), [[[342, Y(5)], [354, Y(5)], [354, Y(0)], [116, Y(0)]], 1], [[[354, Y(9)], [354, Y(5) + 4]], 1],
  ], ['show', 'capture', 'make', 'input', 'detect', 'make', 'match', 'mix', 'make'].map((k, i) => [t[k], 94, (Y(i) + Y(i + 1)) / 2 + (i ? 0 : 7)]).concat([[t.reply, 236, Y(0) - 14, 'reply']]));
  return w + s;
};

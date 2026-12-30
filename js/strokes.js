/* co-Stroke's page: the drawing at its top, and its lists and diagrams. The pictures and words of the page itself are in js/projects.js and js/zh.js.
   In the drawing, black is the person, pink is the AI; the strokes in js/strokes-data.js were recorded from the prototype. */
const A = 'https://arxiv.org/abs/', D = 'https://doi.org/', AI = '#ff5aa5';

/* The papers: year, title, address, where it appeared, what I took from it in English and Chinese */
const PAPERS = [
  { en: ['Drawings became sequences', 'Models learned to continue a drawing one stroke at a time.'], zh: ['画变成了序列', '模型学会了一笔一笔地接着画。'], list: [
    [2017, 'A Neural Representation of Sketch Drawings', A + '1704.03477', 'sketch-rnn', 'A drawing is a series of pen moves, so an unfinished one can be continued.', '一幅画就是一连串落笔动作，所以没画完的画可以接着画。'],
    [2020, 'Sketchformer', A + '2002.10381', ['CVPR, with a co-author at Adobe Research', 'CVPR，合著者之一来自 Adobe Research'], 'Transformers can encode free-hand strokes and use them to classify, rebuild and search.', 'Transformer 能编码手绘笔画，用来分类、重建和检索。'],
    [2024, 'SketchGPT', A + '2405.03099', 'ICDAR', 'Next-token prediction, the idea behind language models, works on strokes.', '语言模型“预测下一个词”的思路，用在笔画上也行得通。'],
    [2025, 'VQ-SGen', 'https://openaccess.thecvf.com/content/ICCV2025/html/Wang_VQ-SGen_A_Vector_Quantized_Stroke_Representation_for_Creative_Sketch_Generation_ICCV_2025_paper.html', 'ICCV', 'One whole stroke is one unit, with shape and position handled apart. This was my original idea, already done.', '一整笔就是一个单位，形状和位置分开处理。这正是我最初的想法，已经有人做了。'],
    [2025, 'SketchAgent', A + '2411.17673', 'CVPR', 'An off-the-shelf multimodal model can draw in strokes and take turns, with no training.', '现成的多模态模型不用训练，就能一笔一笔地画，还能和人轮流。'],
    [2026, 'Sketch-HARP', A + '2511.07889', 'AAAI', 'Strokes can be edited while the drawing is still being generated.', '画还在生成的时候，就可以修改其中的笔画。'],
    [2026, 'VideoSketcher', A + '2602.15819', 'arXiv', 'A language model plans the order, a video model draws it. Process itself is now a research subject.', '语言模型安排顺序，视频模型来画。绘画的过程本身成了研究对象。'],
    [2026, 'PaintCopilot', A + '2605.20941', 'arXiv', 'The closest neighbour: predicts intent, the next stroke, or a region. The history feeds the model. I found no timeline for the person.', '和我最接近的一篇：预测意图、下一笔或一块区域。历史是给模型用的，我没有看到给人用的时间轴。', true],
  ] },
  { en: ['People said what they want from a partner', 'Studies of drawing with a machine kept returning to who leads.'], zh: ['人说出了想要什么样的伙伴', '研究人和机器一起画画，总会回到一个问题：谁来主导。'], list: [
    [2015, 'Drawing Apprentice', D + '10.1145/2757226.2764555', 'Creativity & Cognition', 'You draw a line, the agent answers with a line. Rhythm matters as much as output.', '你画一笔，它回一笔。节奏和结果一样重要。'],
    [2018, 'I Lead, You Help (DuetDraw)', D + '10.1145/3173574.3174223', ['CHI, 30 participants', 'CHI，30 位参与者'], 'People wanted to lead, and to hear the AI’s reasons only when they asked. They rated it low on predictability and control.', '人想要主导，只在自己问的时候才想听 AI 解释。他们觉得它难预测，也不好控制。'],
    [2019, 'collabdraw', 'https://research.google/pubs/collabdraw-an-environment-for-collaborative-sketching-with-an-artificial-agent/', 'Creativity & Cognition', 'Sketches made in turns with an agent were as recognisable as those people made alone.', '和 AI 轮流画出的草图，辨认度和人独自画的一样高。'],
    [2021, 'Exploring Co-Creative Drawing Workflows', D + '10.3389/frobt.2021.577770', 'Frontiers in Robotics and AI', 'Artists guard their autonomy and are wary of anything that interrupts drawing.', '艺术家很在意自主权，对任何打断画画的东西都很警惕。'],
    [2023, 'Drawing with Reframer', D + '10.1145/3581641.3584095', 'IUI', 'Puts two interfaces side by side: one leans to the system’s surprise, one to the person’s control.', '对比了两种界面：一种偏向系统带来的惊喜，一种偏向人的控制。'],
    [2023, 'Autocompletion of Repetitive Stroking', 'https://link.springer.com/article/10.1007/s41095-022-0288-2', 'Computational Visual Media', 'Predictions can be accepted, changed or ignored without leaving the drawing.', '对预测的笔画，可以接受、修改或不理会，都不用离开画面。'],
  ] },
  { en: ['Past actions began to carry intent', 'Outside drawing, edits and history became a kind of input.'], zh: ['过去的操作开始带有意图', '在绘画以外，修改和历史成了一种输入。'], list: [
    [2024, 'PRELUDE and CIPHER', A + '2404.15269', 'arXiv', 'A writing assistant can learn preferences from the edits people make to its text.', '写作助手可以从人对文字的修改里学到偏好。'],
    [2024, 'PrompTHis', D + '10.1109/TVCG.2024.3408255', 'IEEE TVCG', 'Makes the history of prompt edits visible, along with what each edit changed.', '把提示词的修改历史画出来，也显示每次修改带来的变化。'],
    [2024, 'OptiMuse', A + '2401.07312', ['arXiv, 12 design experts', 'arXiv，12 位设计专家'], 'Design work is not linear, while most AI tools expect one instruction after another.', '设计不是直线进行的，而大多数 AI 工具只会一条接一条地等指令。'],
    [2026, 'HistoryPalette', A + '2501.04163', 'CHI', 'Creators reuse alternatives they had set aside, once they can find them again.', '只要还找得到，创作者会重新用上之前放下的方案。'],
    [2026, 'Lost in Translation', D + '10.1145/3772318.3791084', ['CHI, with Autodesk Research', 'CHI，和 Autodesk Research 合作'], 'A warning for my idea: in CAD, command history alone misses why the designer did something.', '这是对我想法的提醒：在 CAD 里，只看命令历史，看不出设计师为什么这么做。'],
  ] },
];
const pick = (v, zh) => Array.isArray(v) ? v[zh ? 1 : 0] : v;
const papers = zh => PAPERS.map(g => { const [h, t] = zh ? g.zh : g.en; return `<div class="papers"><div><h3>${h}</h3><p>${t}</p></div><ol>${g.list.map(([y, name, url, where, en, cn, near]) =>
  `<li><a class="paper${near ? ' near' : ''}" href="${url}"><i class="y">${y}</i><span><b lang="en"><i class="slot"></i><span>${name}</span></b><small>${pick(where, zh)}</small></span><em>${zh ? cn : en}</em></a></li>`).join('')}</ol></div>`; }).join('');

/* What a paper found, and what the interface does about it */
const PAIRS = [
  ['SketchAgent, VideoSketcher', 'Models can draw in strokes and take turns.', 'The AI adds two strokes, then it is your turn.', '模型能一笔一笔地画，也能和人轮流。', 'AI 画两笔，然后轮到你。'],
  ['DuetDraw', 'People want to lead, and the AI was hard to predict.', 'Its next stroke appears first, and can be refused.', '人想主导，而 AI 很难预测。', '下一笔会先显示出来，可以拒绝。'],
  ['Autocompletion of Repetitive Stroking', 'A prediction can be ignored without leaving the drawing.', 'Keep drawing, and the AI steps back.', '不用离开画面，就能不理会预测。', '你继续画，AI 就会让开。'],
  ['HistoryPalette', 'People reuse alternatives they had set aside.', 'The old path stays next to the new one.', '人会重新用上之前放下的方案。', '旧的路径留在新路径旁边。'],
  ['Lost in Translation', 'History alone does not say why something was done.', 'Each step shows who made it. The why is still missing.', '只看历史，看不出为什么这么做。', '每一步都写明是谁画的，但还没有写原因。'],
];
const pairs = zh => `<ul class="pairs">${PAIRS.map(([who, a, b, c, d]) => `<li><span>${zh ? c : a}<small lang="en">${who}</small></span><svg viewBox="0 0 34 12" aria-hidden="true"><path d="M0 6h32M27 1l5 5-5 5"/></svg><b>${zh ? d : b}</b></li>`).join('')}</ul>`;

const TABLE = {
  en: [['', 'Photoshop History panel', 'AI Assistant in Photoshop', 'co-Stroke'], ['You direct it by', 'Selecting an earlier state', 'Text or voice. On the web, also marks with a prompt', 'Drawing a stroke at any step'], ['Go back and change something', 'Later states are removed, unless non-linear history is on', 'Not described in the announcement I read', 'A new path grows, the old one stays'], ['What the steps are for', 'Recovery. 20 states by default, cleared when the file closes', 'Guidance, or edits that run by themselves', 'Direction']],
  zh: [['', 'Photoshop 历史记录面板', 'Photoshop 里的 AI 助手', 'co-Stroke'], ['怎么指挥它', '选中之前的某个状态', '文字或语音。网页版还可以在图上做标记，再配提示词', '在任意一步画一笔'], ['回到过去再改动', '后面的状态会被删掉，除非打开非线性历史记录', '我读到的公告里没有说明', '长出一条新路径，旧的还在'], ['这些步骤用来做什么', '恢复。默认 20 个状态，关闭文件就清空', '给出指引，或自动完成编辑', '指明方向']],
};
const compare = zh => { const [head, ...rows] = TABLE[zh ? 'zh' : 'en']; return `<table class="versus"><thead><tr>${head.map(h => h ? `<th scope="col">${h}</th>` : '<td></td>').join('')}</tr></thead><tbody>${rows.map(([h, ...c]) => `<tr><th scope="row">${h}</th>${c.map((t, i) => `<td data-of="${head[i + 1]}">${t}</td>`).join('')}</tr>`).join('')}</tbody></table>`; };

const RINGS = [[44, 'Undo, and it comes back', 'How often undoing an AI stroke and asking again brought nearly the same stroke.', '撤销之后，它又回来了', '撤销 AI 的一笔再让它画，有多少次画出几乎一样的一笔。'], [13, 'One stroke moves it a little', 'How far changing the last stroke moved the prediction, if a completely different drawing is 100%.', '一笔只能带动一点点', '换掉最后一笔，预测会变多少。换成一幅完全不同的画算 100%。']];
const arc = n => { const t = n * Math.PI / 50; return `M50 9A41 41 0 ${n > 50 ? 1 : 0} 1 ${(50 + 41 * Math.sin(t)).toFixed(2)} ${(50 - 41 * Math.cos(t)).toFixed(2)}`; };   // drawn, because a dash leaves a nick at the start
const rings = zh => `<div class="rings">${RINGS.map(([n, a, b, c, d]) => `<div><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="41"/><path class="part-of" d="${arc(n)}"/><text x="50" y="51">${n}%</text></svg><div><h3>${zh ? c : a}</h3><p>${zh ? d : b}</p></div></div>`).join('')}</div>`;

/* The proposal: shared history in the middle, everything else can be replaced */
const PLAN = {
  en: { lanes: ['You', 'History', 'AI'], draw: ['Draw a stroke', 'At the end, or at any step'], look: ['Look and judge', 'Compare the paths'], all: ['Shared history', 'Every stroke, with its author and its time'], ai: [['Interaction controller', 'When, how much, which layer'], ['Multimodal model', 'Reads the change, plans'], ['Stroke model', 'Makes editable strokes']], back: 'Go back and change one stroke' },
  zh: { lanes: ['你', '历史', 'AI'], draw: ['画一笔', '在最后，或任意一步'], look: ['看，再判断', '对比几条路径'], all: ['共享的历史', '每一笔，连同是谁画的、什么时候画的'], ai: [['交互控制器', '何时画、画多少、在哪层'], ['多模态模型', '看懂改动，安排下一步'], ['笔画模型', '画出可以编辑的笔画']], back: '回到过去，改一笔' },
};
const future = zh => {
  const t = PLAN[zh ? 'zh' : 'en'], box = (x, y, w, [a, b]) => `<rect x="${x}" y="${y}" width="${w}" height="66"/><text class="b" x="${x + 14}" y="${y + 28}">${a}</text><text x="${x + 14}" y="${y + 49}">${b}</text>`, tip = (x, y, r, c = 'tip-d') => `<path class="${c}" d="M0 0l-9 -4.5v9z" transform="translate(${x} ${y}) rotate(${r})"/>`;
  return `<svg class="boards stack" viewBox="0 0 1000 306" aria-hidden="true">${t.lanes.map((n, i) => `${i ? `<path class="ring" d="M0 ${i * 108 - 10}H1000"/>` : ''}<text class="b" x="0" y="${i * 108 + 41}">${n}</text>`).join('')}
    ${box(120, 1, 230, t.draw)}${box(750, 1, 230, t.look)}${box(120, 111, 860, t.all)}${t.ai.map((b, i) => box(120 + i * 315, 221, 230, b)).join('')}
    <path d="M235 67V102M235 177V212M350 254H426M665 254H741M865 221V186M865 111V76"/>${tip(235, 111, 90)}${tip(235, 221, 90)}${tip(435, 254, 0)}${tip(750, 254, 0)}${tip(865, 177, -90)}${tip(865, 67, -90)}
    <path class="pow" d="M750 34H359"/>${tip(350, 34, 180, 'tip-p')}<text class="hot" x="550" y="22" text-anchor="middle">${t.back}</text></svg>`;
};

const MORE = [
  ['Horvitz, Principles of Mixed-Initiative User Interfaces, CHI 1999', D + '10.1145/302979.303030'], ['Amershi et al., Guidelines for Human-AI Interaction, CHI 2019', D + '10.1145/3290605.3300233'], ['Shneiderman, Direct Manipulation, IEEE Computer 1983', D + '10.1109/MC.1983.1654471'], ['Shneiderman, Creativity Support Tools, CACM 2007', D + '10.1145/1323688.1323689'],
  ['Rezwana and Maher, Designing Creative AI Partners with COFI, ACM TOCHI', D + '10.1145/3519026'], ['Lee, Liang and Yang, CoAuthor, CHI 2022', D + '10.1145/3491102.3502030'], ['Deterding et al., Mixed-Initiative Creative Interfaces, CHI EA 2017', D + '10.1145/3059454.3059458'], ['When Is a Tool a Tool? User Perceptions of System Agency, DIS 2023', D + '10.1145/3563657.3595977'],
  ['Quantifying Collaboration with a Co-Creative Drawing Agent, ACM TiiS 2017', D + '10.1145/3009981'], ['CICADA, IEEE TVCG 2024', A + '2209.12588'], ['AI Drawing Partner, 2025', A + '2501.06607'], ['CoSE: Compositional Stroke Embeddings, NeurIPS 2020', 'https://eth-ait.github.io/cose/'],
  ['Sketch-BERT, CVPR 2020', A + '2005.09159'], ['DoodleFormer, 2021', A + '2112.03258'], ['ShadowDraw, SIGGRAPH 2011', D + '10.1145/2010324.1964922'], ['Dialog on a Canvas with a Machine, 2019', A + '1910.04386'],
  ['Block and Detail, UIST 2024', D + '10.1145/3654777.3676444'], ['Inkspire, CHI 2025', D + '10.1145/3706598.3713397'], ['Why Johnny Can’t Prompt, CHI 2023', D + '10.1145/3544548.3581388'], ['Homogenization Effects of LLMs on Human Creative Ideation, C&C 2024', D + '10.1145/3635636.3656204'],
  ['Fuzzy Linkography, 2025', A + '2502.04599'], ['Quick, Draw! dataset', 'https://github.com/googlecreativelab/quickdraw-dataset'], ['Compositional Structures as Substrates for Human-AI Co-creation, Adobe Research and UC San Diego, CHI 2025', 'https://research.adobe.com/news/an-experimental-new-design-approach-for-human-ai-co-creation/'],
];
const more = () => `<ul class="reading-list" lang="en">${MORE.map(([t, u]) => `<li><a href="${u}">${t}</a></li>`).join('')}</ul>`;

export const strokes = (name, lang) => ({ papers, pairs, compare, rings, future, more })[name](lang === 'zh');

/* The drawing at the top. One circle, three second strokes, and a row of steps for each path that grew from it. */
const SAY = {
  en: { ask: 'One circle. Pick the second stroke:', keys: { Cat: 'Pointed ear', Rabbit: 'Long ear', Lion: 'Ring' }, alt: 'A drawing begun by a person in black and finished by the AI in pink', step: (k, i, me) => `${k}, step ${i}, ${me ? 'person' : 'AI'}` },
  zh: { ask: '同一个圆，选第二笔：', keys: { Cat: '尖耳朵', Rabbit: '长耳朵', Lion: '一个圈' }, alt: '人用黑色开头，AI 用粉色画完的画', step: (k, i, me) => `${{ Cat: '猫', Rabbit: '兔子', Lion: '狮子' }[k]}，第 ${i} 步，${me ? '人' : 'AI'}` },
};
/* Brush outline: width follows pressure, the ends taper */
const outline = (s, upto) => {
  const P = new Path2D(), N = s.p.length / 3, m = Math.max(1, Math.ceil(N * upto)); let a, b, q;
  for (let i = 0; i < m; i++) {
    const x = s.p[i * 3], y = s.p[i * 3 + 1], r = 4 * (.35 + s.p[i * 3 + 2] / 100 * 1.1) * Math.min(1, .35 + Math.min(i, N - 1 - i) / Math.min(5, N / 3 + 1) * .65);
    P.moveTo(x + r, y); P.arc(x, y, r, 0, 7, true);
    const L = i ? Math.hypot(x - a, y - b) : 0;
    if (L > .01) { const u = -(y - b) / L, v = (x - a) / L; P.moveTo(a + u * q, b + v * q); P.lineTo(x + u * r, y + v * r); P.lineTo(x - u * r, y - v * r); P.lineTo(a - u * q, b - v * q); P.closePath(); }
    a = x; b = y; q = r;
  }
  return P;
};
const paint = (c, list, part, small) => {
  const d = Math.min(2, devicePixelRatio || 1), w = c.clientWidth * d, h = c.clientHeight * d; if (!w) return;
  c.width = w; c.height = h;
  const g = c.getContext('2d'), z = Math.min(w / 840, h / (small ? 560 : 545)); g.setTransform(z, 0, 0, z, w / 2 - 480 * z, h / 2 - (small ? 342 : 338) * z);
  list.forEach((s, i) => { const last = i === list.length - 1, P = outline(s, last ? part : 1); g.fillStyle = g.strokeStyle = s.b === 'y' ? '#000' : AI; if (small) { g.globalAlpha = last ? 1 : .4; g.lineWidth = last ? 14 : 6; g.stroke(P); } g.fill(P); });
};
export const wireStrokes = async (box, lang) => {
  const { PATHS } = await import('./strokes-data.js'); if (!box.isConnected) return;
  const t = SAY[lang] || SAY.en, still = matchMedia('(prefers-reduced-motion: reduce)'), names = Object.keys(PATHS);
  box.innerHTML = `<div class="pick"><span>${t.ask}</span>${names.map(k => `<button type="button" data-k="${k}">${t.keys[k]}</button>`).join('')}</div><canvas class="big" role="img" aria-label="${t.alt}"></canvas>
    <div class="lanes">${names.map((k, l) => `<div class="lane" data-l="${k}">${PATHS[k].map((s, i) => l && !i ? '<i></i>' : `<button type="button" class="${s.b}" data-i="${i + 1}" aria-label="${t.step(k, i + 1, s.b === 'y')}"><canvas></canvas></button>`).join('')}</div>`).join('')}</div>`;
  const big = box.querySelector('.big'), lanes = [...box.querySelectorAll('.lane')], steps = [...box.querySelectorAll('.lane button')], keys = [...box.querySelectorAll('[data-k]')];
  let cur = 'Lion', n = 1, part = 1, raf = 0;
  const mark = () => {
    keys.forEach(b => b.setAttribute('aria-pressed', b.dataset.k === cur)); lanes.forEach(l => l.classList.toggle('on', l.dataset.l === cur));
    steps.forEach(b => b.parentNode.dataset.l === cur && +b.dataset.i === n ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'));
  };
  const draw = () => paint(big, PATHS[cur].slice(0, n), part);
  const run = (k, from = 2) => {
    cancelAnimationFrame(raf); cur = k;
    if (still.matches) { n = PATHS[k].length; part = 1; mark(); return draw(); }
    n = from; mark(); let t0 = performance.now();
    const tick = now => {
      if (!box.isConnected) return;
      const s = PATHS[k][n - 1], d = Math.max(240, Math.min(750, s.p.length * 2.4)); part = Math.max(0, Math.min(1, (now - t0) / d)); draw();
      if (now - t0 > d + (s.b === 'y' ? 420 : 70)) { if (n >= PATHS[k].length) return; n++; t0 = now; mark(); }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  };
  keys.forEach(b => b.addEventListener('click', () => run(b.dataset.k)));
  steps.forEach(b => b.addEventListener('click', () => { cancelAnimationFrame(raf); cur = b.parentNode.dataset.l; n = +b.dataset.i; part = 1; mark(); draw(); }));
  new ResizeObserver(() => { steps.forEach(b => paint(b.firstChild, PATHS[b.parentNode.dataset.l].slice(0, b.dataset.i), 1, true)); draw(); }).observe(big);
  run(cur, 1);
};

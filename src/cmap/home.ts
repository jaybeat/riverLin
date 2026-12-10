import { CORE_TERM, HIGHLIGHT_PHRASE, type Item } from './draw';
import type { MapDef, Prop } from './PropMap';

/*
 * 首页「研究」第一块的图。只属于本站，在这里改；不在 npm run sync:cmap 的范围里。
 * （第二、三块的图在 maps.ts、example.ts，是从 cmap 仓库同步来的，不要手改。）
 *
 * 它和 cmap 应用首页的第一张图（maps.ts 的 UNDERSTANDING）故意不一样：
 * 那张忠实地讲书，每条命题都有出处；这张加了我自己的一条线——AI 时代为什么更需要理解。
 * 所以每条命题旁边都写明：出自吴金闪《概念地图学习与教学方法》的哪一节，还是我自己的判断。
 *
 * 同一张图有两套坐标，概念、连接词、命题共用一份：
 * - WHY_UNDERSTAND：横排，宽屏用。和另外两张图一样铺满 880px 的图框。
 * - WHY_UNDERSTAND_TALL：竖排，手机用。窄而高，放大字号后各框仍不重叠，字能保持在 12px 左右。
 * 改命题或文字，两套都跟着变；挪位置要两套各看一遍。
 */

/**
 * 焦点问题只有一个，「为什么要理解」和「理解是什么」连成一个论证：
 * - 右边一列是主线：AI 的产出要靠人判断，判断依赖理解；理解的外在形式是知识的组织方式，组织方式依赖于知识之间的联系。
 *   后两段是全图的亮点，排成一条竖线。
 * - 中间是「理解不是什么」：机械式学习收集、记录和记忆一条一条的知识，很难学到理解。
 * - 左边一条线把两半接起来：机械式学习费力攒下的，正是 AI 随时能给的。
 * - 关于「知识之间的联系」的三件事在它那里汇合：组织方式依赖它，一条一条的知识缺少它，概念地图把它显性化。
 */
const FOCUS_QUESTION = 'AI 能做的事越来越多，人为什么反而更需要理解？';

type Node = Omit<Item, 'x' | 'y'>;
const c = (id: string, text: string, look?: Item['look']): Node => ({ id, text, kind: 'concept', look });
const p = (id: string, text: string, look?: Item['look']): Node => ({ id, text, kind: 'phrase', look });

const NODES: Node[] = [
  c('ai', 'AI'),
  c('out', 'AI 的产出'),
  c('judge', '人的判断'),
  c('understand', '人的理解'),
  c('rote', '机械式学习'),
  c('org', '知识的组织方式', CORE_TERM),
  c('pieces', '一条一条的知识'),
  c('links', '知识之间的联系'),
  c('cmap', '概念地图'),
  p('p-out', '带来越来越多的'),
  p('p-judge', '对不对、怎么用，要靠'),
  p('p-dep', '依赖于'),
  p('p-form', '外在形式是', HIGHLIGHT_PHRASE),
  p('p-need', '依赖于', HIGHLIGHT_PHRASE),
  p('p-give', '能随时给出'),
  p('p-hard', '很难学到'),
  p('p-rote', '收集、记录和记忆'),
  p('p-lack', '缺少'),
  p('p-show', '显性化'),
];

const PROPS: Prop[] = [
  // ---- 为什么更需要理解：我自己的判断 ----
  { s: 'ai', p: 'p-out', o: 'out' },
  { s: 'out', p: 'p-judge', o: 'judge' },
  // 句式同书 2.2 的“运用和创造知识 依赖于 理解知识”，内容是我的
  { s: 'judge', p: 'p-dep', o: 'understand' },
  // ---- 理解是什么 ----
  // 书 2.2（第 29 页）：对知识的理解的外在形式是这些知识的组织方式。说“外在形式”，不说理解就是组织方式
  { s: 'understand', p: 'p-form', o: 'org', core: true },
  // 书 2.2（第 29–30 页）的原话是“组织方式最关键的是知识之间的联系”。这里改写成“依赖于”：
  // 没有联系就谈不上组织，联系是前提而不只是几个方面里最重要的一个；
  // 这样“一条一条的知识 缺少 联系”才直接推出它得不到组织方式
  { s: 'org', p: 'p-need', o: 'links', core: true },
  // ---- 理解不是什么 ----
  // 书 2.1（第 28 页）：收集、记录和记忆知识的方式叫机械式学习。书里的定义没有“只”字
  { s: 'rote', p: 'p-rote', o: 'pieces' },
  { s: 'rote', p: 'p-hard', o: 'understand' }, // 书 2.1（第 28 页）：也能学到知识，但是很难学到知识的理解
  { s: 'pieces', p: 'p-lack', o: 'links' }, // 书 2.2（第 29 页）：只有一条一条的知识、不考虑联系的集合；图 2.1
  // ---- 把两半接起来：我自己的判断 ----
  { s: 'ai', p: 'p-give', o: 'pieces' },
  // ---- 工具 ----
  { s: 'cmap', p: 'p-show', o: 'links' }, // 书 2.2（第 30 页）：使知识之间的内在联系显性化、直观化
];

/** 把一套坐标（viewBox 里的中心点）配到节点上；retext 给个别连接词换成分行的写法 */
function place(at: Record<string, [x: number, y: number]>, retext: Record<string, string> = {}): Item[] {
  return NODES.map((n) => ({ ...n, text: retext[n.id] ?? n.text, x: at[n.id][0], y: at[n.id][1] }));
}

const BASE = { focus: FOCUS_QUESTION, label: FOCUS_QUESTION.replace('？', ''), props: PROPS };

/**
 * 横排：五行。主线在右边一列，「概念地图」在「联系」的右边，最下面一行从左到右是
 * 一条一条的知识 —缺少→ 知识之间的联系 ←显性化— 概念地图。
 * 竖线上的连接词都靠近起点，给终点的箭头留出位置。
 */
export const WHY_UNDERSTAND: MapDef = {
  ...BASE,
  viewBox: '-12 0 800 428',
  k: { wide: 4 / 3, narrow: 4 / 3 },
  boxes: place({
    ai: [90, 30],
    out: [480, 30],
    judge: [480, 122],
    understand: [480, 214],
    rote: [270, 214],
    org: [480, 306],
    pieces: [90, 398],
    links: [480, 398],
    cmap: [710, 398],
    'p-out': [280, 30],
    'p-judge': [480, 74],
    'p-dep': [480, 166],
    'p-form': [480, 258],
    'p-need': [480, 350],
    'p-give': [90, 160],
    'p-hard': [378, 214],
    'p-rote': [180, 306], // “机械式学习 → 一条一条的知识”这条斜线的中点
    'p-lack': [300, 398],
    'p-show': [615, 398],
  }),
};

/**
 * 竖排：六行。「概念地图」放在「联系」正下方，整张图窄而高。
 * 坐标是按 k.narrow 下的框宽排的；斜线上的“收集、记录和记忆”分两行，免得碰到左边那条竖线。
 */
export const WHY_UNDERSTAND_TALL: MapDef = {
  ...BASE,
  viewBox: '2 0 624 622',
  k: { wide: 4 / 3, narrow: 23 / 12 },
  boxes: place(
    {
      ai: [105, 30],
      out: [510, 30],
      judge: [510, 142],
      understand: [510, 254],
      rote: [240, 254],
      org: [510, 366],
      pieces: [105, 478],
      links: [510, 478],
      cmap: [510, 590],
      'p-out': [282, 30],
      'p-judge': [510, 78],
      'p-dep': [510, 190],
      'p-form': [510, 302],
      'p-need': [510, 414],
      'p-give': [105, 170],
      'p-hard': [374, 254],
      'p-rote': [183.3, 348],
      'p-lack': [295, 478],
      'p-show': [510, 542],
    },
    { 'p-rote': '收集、记录\n和记忆' },
  ),
};

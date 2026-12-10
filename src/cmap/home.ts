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
 * 只有一套坐标，手机和电脑共用。坐标是按手机上放大后的框宽（k.narrow）排的，所以挪了位置要在 375px 宽下再看一遍。
 * 电脑上图框和另外两张图同宽，图本身限宽、在框里居中（home.css 的 .home-figure-fit），不放大到铺满。
 *
 * 这张图里没有“概念地图”这个概念：它不回答下面的焦点问题，只是挂在“联系”上的一个末端，
 * 放进来图要多一行一列。工具留到首页的“项目”里讲。
 */

/**
 * 焦点问题只有一个，「为什么要理解」和「理解是什么」连成一个论证：
 * - 右边一列是主线：AI 的产出要靠人判断，判断依赖理解；理解的外在形式是知识的组织方式，组织方式依赖于知识之间的联系。
 *   后两段是全图的亮点，排成一条竖线。
 * - 中间是「理解不是什么」：机械式学习收集、记录和记忆一条一条的知识，很难学到理解。
 * - 左边一条线把两半接起来：机械式学习费力攒下的，正是 AI 随时能给的。
 * - 两条线在「知识之间的联系」汇合：组织方式依赖它，一条一条的知识缺少它。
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
  p('p-out', '带来越来越多的'),
  p('p-judge', '对不对、怎么用，要靠'),
  p('p-dep', '依赖于'),
  p('p-form', '外在形式是', HIGHLIGHT_PHRASE),
  p('p-need', '依赖于', HIGHLIGHT_PHRASE),
  p('p-give', '能随时给出'),
  p('p-hard', '很难学到'),
  // 在“机械式学习 → 一条一条的知识”这条斜线上；分两行，免得碰到左边那条竖线
  p('p-rote', '收集、记录\n和记忆'),
  p('p-lack', '缺少'),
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
];

/** 坐标是 viewBox 里的中心点 */
const AT: Record<string, [x: number, y: number]> = {
  // 五行；主线在右边一列。上面两段行距 94，下面两段是亮点、箭头更长，行距 98
  ai: [90, 30],
  out: [458, 30],
  judge: [458, 124],
  understand: [458, 218],
  rote: [222, 218],
  org: [458, 316],
  pieces: [90, 414],
  links: [458, 414],
  'p-out': [256, 30],
  // 竖线上的连接词都靠近起点，给终点的箭头留出位置
  'p-judge': [458, 72],
  'p-dep': [458, 166],
  'p-form': [458, 260],
  'p-need': [458, 358],
  'p-give': [90, 124],
  'p-hard': [341, 218],
  'p-rote': [156, 316], // 斜线的中点
  'p-lack': [274, 414],
};

export const WHY_UNDERSTAND: MapDef = {
  focus: FOCUS_QUESTION,
  label: FOCUS_QUESTION.replace('？', ''),
  viewBox: '2 0 554 444',
  // 手机上整张图缩到一半多一点，所以把字放大到 5/3；位置不变
  k: { wide: 4 / 3, narrow: 5 / 3 },
  boxes: NODES.map((n) => ({ ...n, x: AT[n.id][0], y: AT[n.id][1] })),
  props: PROPS,
};

import { CORE_TERM, HIGHLIGHT_PHRASE, type Item } from './draw';
import type { MapDef } from './PropMap';

/*
 * 照搬自 cmap 仓库（D:\code\systematic_learning）的 web/src/pages/welcome/maps.ts。
 * 以 cmap 仓库为准：那边的图改了，把那个文件整份复制过来，再补上这三行说明。
 *
 * 首页上几张图的内容。每个概念、每条命题都要能在吴金闪《概念地图学习与教学方法》里找到出处，
 * 出处写在旁边的注释里；我们自己整理出来的，也在注释里说明。坐标是 viewBox 里的中心点。
 */

const c = (id: string, text: string, x: number, y: number, look?: Item['look']): Item => ({ id, text, x, y, kind: 'concept', look });
const p = (id: string, text: string, x: number, y: number, look?: Item['look']): Item => ({ id, text, x, y, kind: 'phrase', look });

/** 画布上概念 12px，首页放大到 16px */
const K = 4 / 3;

// ---------- 首屏：怎样才算理解了知识 ----------

/**
 * 据第 2.1、2.2 节的正文整理，书里没有这张图（书中图 2.2 回答的是“什么是学习的目的”，这里往下追了一步）。
 * 左边一列是理解这条线，右边一列是机械式学习这条线，两条线在“知识之间的联系”汇合：一边以它为关键，一边缺少它。
 * “理解知识”和“机械式学习”放在同一高度，中间那条横线就是两者的对照。
 */
export const UNDERSTANDING: MapDef = {
  focus: '怎样才算理解了知识？',
  label: '怎样才算理解了知识',
  viewBox: '6 0 744 494',
  // 手机上整张图会缩到不到一半，所以再放大，位置不变
  k: { wide: K, narrow: 23 / 12 },
  boxes: [
    c('learn', '学习', 50, 44),
    c('use', '运用和创造知识', 300, 44),
    c('understand', '理解知识', 300, 184),
    c('rote', '机械式学习', 640, 184),
    c('org', '知识的组织方式', 300, 324, CORE_TERM),
    c('pieces', '一条一条的知识', 640, 324),
    c('links', '知识之间的联系', 470, 450),
    c('cmap', '概念地图', 100, 450),
    p('p-for', '为了', 148, 44),
    p('p-dep', '依赖于', 300, 114),
    p('p-form', '外在形式是', 300, 254, HIGHLIGHT_PHRASE),
    p('p-key', '最关键的是', 385, 387),
    p('p-rote', '收集、记录和记忆', 640, 254),
    p('p-hard', '很难学到', 470, 184),
    p('p-lack', '缺少', 555, 387),
    p('p-show', '显性化', 285, 450),
  ],
  props: [
    { s: 'learn', p: 'p-for', o: 'use' }, // 2.4：学习的根本目的是为了创造和运用知识；图 2.2
    { s: 'use', p: 'p-dep', o: 'understand' }, // 2.2 开头：为什么会归结到理解知识；图 2.2
    // 2.2（第 29 页）：对知识的理解的外在形式是这些知识的组织方式。说“外在形式”，不说理解就是组织方式
    { s: 'understand', p: 'p-form', o: 'org', core: true },
    { s: 'org', p: 'p-key', o: 'links' }, // 2.2（第 29–30 页）：组织方式最关键的是知识之间的联系
    // 2.1（第 28 页）：收集、记录和记忆知识的方式叫机械式学习。书里的定义没有“只”字
    { s: 'rote', p: 'p-rote', o: 'pieces' },
    { s: 'rote', p: 'p-hard', o: 'understand' }, // 2.1（第 28 页）：也能学到知识，但是很难学到知识的理解
    { s: 'pieces', p: 'p-lack', o: 'links' }, // 2.2（第 29 页）：只有一条一条的知识、不考虑联系的集合；图 2.1
    { s: 'cmap', p: 'p-show', o: 'links' }, // 2.2（第 30 页）：使知识之间的内在联系显性化、直观化
  ],
};

// ---------- 一门学科的知识，是怎么组织起来的 ----------

/** 一门学科的知识分三层，从上到下。第二张图的三个层节点和它上面的金字塔都用这三个名字 */
export const LAYERS = ['学科大图景', '学科概念', '事实和程序'] as const;

/**
 * 模板：一门学科的知识分三层，三层都是节点，关系画在层与层之间。书里没有这张图，是我们整理的。
 * - 三层的分法和“事实和程序”来自这本书后来的版本：事实性程序性知识、学科概念知识、学科大图景。
 *   原图还有第四层“一般性人类思维、教和学的方法”，它超出一门学科，这里不画。
 * - 层与层有两种关系。向下是“生成”：后来版本的“高层知识生成器”，少量高层知识能生成大量低层知识。
 *   向上是“具体体现”：2015 版第 6.1 节说要把大图景随时体现在小问题之中。
 * - 层里面的内容来自 2015 版：第 6.1、9.1 节说大图景是学科的基本任务、基本研究对象、基本研究方法、核心问题、核心思想；
 *   第 2.2 节（第 29 页）说要搞清楚最基本的概念是什么、哪些概念可以从它们导出。
 * - 布局：左支是学科大图景，右支是学科概念，都从“知识的组织方式”分出来；右支低一层，高低不同就是层不同。
 *   每层里按阅读顺序排：先问题后方法，先基本概念后导出概念。
 */
export const TEMPLATE: MapDef = {
  focus: '一门学科的知识，是怎么组织起来的？',
  label: '一门学科的知识是怎么组织起来的',
  viewBox: '0 0 840 600',
  k: { wide: K, narrow: K },
  // 只画分隔线，不写层名：三层已经是节点了
  bands: [{ top: 168 }, { top: 335 }, { top: 512 }],
  boxes: [
    c('understand', '理解一门学科', 420, 30),
    c('org', '知识的组织方式', 420, 118, CORE_TERM),
    c('big', LAYERS[0], 240, 212),
    c('bq', '基本对象和问题', 110, 302),
    c('idea', '核心思想和方法', 370, 302),
    c('concept', LAYERS[1], 630, 388),
    c('basic', '基本概念', 520, 470),
    c('derived', '导出概念', 740, 470),
    c('facts', LAYERS[2], 430, 562),
    p('p-is', '外在形式是', 420, 74),
    p('p-top', '最上层是', 240, 165),
    p('p-trunk', '主干是', 790, 300),
    p('p-has-big', '包含', 240, 256),
    p('p-solve', '解决要靠', 240, 302),
    p('p-gen-concept', '生成', 560, 232),
    p('p-embody', '具体体现', 490, 272, HIGHLIGHT_PHRASE),
    p('p-has-concept', '包含', 630, 430),
    p('p-derive', '导出', 630, 470),
    p('p-gen-facts', '生成', 430, 447),
  ],
  props: [
    { s: 'understand', p: 'p-is', o: 'org' }, // 2.2：对知识的理解的外在形式是这些知识的组织方式。和首屏那张图是同一句
    { s: 'org', p: 'p-top', o: 'big' }, // 6.1、9.1：大图景、核心思想
    { s: 'big', p: 'p-has-big', o: 'bq' }, // 9.1：学科的基本任务、基本研究对象、核心问题
    { s: 'big', p: 'p-has-big', o: 'idea' }, // 9.1：基本研究方法、核心思想
    { s: 'bq', p: 'p-solve', o: 'idea' }, // 我们的整理：思想和方法是用来解决问题的（依据 9.1）
    { s: 'org', p: 'p-trunk', o: 'concept' }, // 2.2：最基本的概念、导出的概念
    { s: 'big', p: 'p-gen-concept', o: 'concept' }, // 后来版本：高层知识生成器
    { s: 'concept', p: 'p-has-concept', o: 'basic' }, // 2.2：最基本的概念是什么
    { s: 'concept', p: 'p-has-concept', o: 'derived' }, // 2.2：哪些概念可以从这些基本概念导出
    { s: 'basic', p: 'p-derive', o: 'derived' }, // 2.2
    { s: 'concept', p: 'p-gen-facts', o: 'facts' }, // 后来版本：第一层是事实性程序性知识，由上面的层生成
    // 亮点：全图唯一向上的线。6.1：要把大图景随时体现在小问题之中
    { s: 'concept', p: 'p-embody', o: 'big', core: true },
  ],
};

/** 测试用：首页上所有的图 */
export const ALL_MAPS: Record<string, MapDef> = { UNDERSTANDING, TEMPLATE };

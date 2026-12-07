import { ASK, CORE_TERM, HIGHLIGHT_PHRASE, type Item } from './draw';
import { LAYERS } from './maps';
import type { MapDef } from './PropMap';

/*
 * 照搬自 cmap 仓库（D:\code\systematic_learning）的 web/src/pages/welcome/example.ts。
 * 以 cmap 仓库为准：那边的图改了，把那个文件整份复制过来，再补上这三行说明。
 *
 * 首页的例子：《数据结构》这门课。
 * - DS_ORG：按上一张模板图的组织方式，画这门课的知识怎么分三层、怎么连。这张图应用里没有，是我们整理的。
 * - DS_SMALL：应用里真实的第 4 张小图，照搬。线上的图改了，这里要跟着改。
 * - DS_FULL：公开的分享页，整门课的图在那里看。
 */

const c = (id: string, text: string, x: number, y: number, look?: Item['look']): Item => ({ id, text, x, y, kind: 'concept', look });
const p = (id: string, text: string, x: number, y: number, look?: Item['look']): Item => ({ id, text, x, y, kind: 'phrase', look });

/** 公开的分享页：整门课的 1 张大图和 21 张小图 */
export const DS_FULL = 'https://cmap.riverlin.me/#/s/dnzH2E__0fhidsG5DWOO6g';

/** 画布上概念 12px，这一节的图节点多，放大到约 14px */
const K = 1.15;

// ---------- 《数据结构》的知识，是怎么组织起来的 ----------

/**
 * 骨架和模板一样：理解一门学科 → 知识的组织方式 → 三层，层与层之间向下“生成”、向上“具体体现”。
 * 三个层节点排在左边一列；每层右边是这门课里的概念，一个框一个概念，连上它们自己的关系。
 * 横向三列对应三个基本问题（原图三个模块的小标题就是这三个问题）。
 *
 * 内容的出处：
 * - 研究对象、三个基本问题、四条思想和方法：数据结构-大图景与大图 的大图景表格，原话。
 *   为了简单合并了两处：研究对象合成“数据的关系和操作”；第三列的两条方法合成一个框。
 * - 基本概念之间的四条命题（表示靠、操作靠、设计取决于、代价用…度量）：线上大图的原命题 13a、13b、21a、22。
 * - 基本概念、导出概念各举了几个，哪些算基本、哪些算导出是我们分的；导出概念按来源合成三个框。
 * - 两条事实：第 4 张小图。
 * - “先问、再问、最后问”“方法生成概念”“从哪个基本概念导出”是我们的整理。
 */
export const DS_ORG: MapDef = {
  focus: '《数据结构》的知识，是怎么组织起来的？',
  label: '《数据结构》的知识是怎么组织起来的',
  viewBox: '20 0 900 862',
  k: { wide: K, narrow: K },
  // 只画分隔线：三层的名字在左边一列的节点上
  bands: [{ top: 150 }, { top: 436 }, { top: 773 }],
  boxes: [
    // 左边一列：入口和三个层节点，和模板一样
    c('understand', '理解《数据结构》', 90, 28),
    c('org', '知识的组织方式', 90, 104, CORE_TERM),
    c('big', LAYERS[0], 90, 182),
    c('concept', LAYERS[1], 90, 478),
    c('facts', LAYERS[2], 90, 808),
    p('p-is', '外在形式是', 90, 66),
    p('p-top', '最上层是', 90, 143),
    p('p-gen-concept', '生成', 62, 330),
    p('p-embody', '具体体现', 128, 330, HIGHLIGHT_PHRASE),
    p('p-gen-facts', '生成', 90, 648),

    // 学科大图景：研究对象，三个基本问题，各自的方法
    c('obj', '数据的关系和操作', 320, 182),
    c('q1', '问题里的数据是什么关系、\n需要哪些操作？', 300, 276),
    c('q2', '这些关系怎样\n在存储器里表示？', 540, 276),
    c('q3', '每种表示下各操作\n要花多少代价，该选哪种？', 800, 276),
    c('i1', '抽象与实现分离', 300, 394),
    // i2：弯引号按半个字宽估算，画出来却是整个字宽，所以两边各补两个空格把框撑开（画的时候首尾空格不占位置）
    c('i2', '  用“相邻”或“指针”  \n表示关系', 540, 394),
    c('i3', '用增长率度量代价；\n按操作需求权衡，\n没有绝对最优', 800, 394),
    p('p-obj', '研究对象是', 195, 182),
    p('p-ask1', '先问', 308, 224),
    p('p-ask2', '再问', 434, 276),
    p('p-ask3', '最后问', 656, 276),
    p('p-solve1', '解决要靠', 300, 333),
    p('p-solve2', '解决要靠', 540, 333),
    p('p-solve3', '解决要靠', 800, 328),

    // 学科概念：基本概念和它们之间的关系，再导出别的概念
    c('adt', '抽象数据类型', 300, 513),
    c('store', '存储结构', 505, 513),
    c('hash', '堆、哈希表', 655, 513),
    c('time', '时间复杂度', 800, 513),
    c('algo', '算法', 540, 603),
    c('logic', '逻辑结构', 255, 653),
    c('linear', '线性表、栈、队列', 170, 736),
    c('tree', '树、图', 340, 736),
    p('p-make1', '生成', 300, 456),
    p('p-make2', '生成', 522, 456),
    p('p-make3', '生成', 800, 460),
    p('p-rep', '表示靠', 405, 513),
    p('p-derive-s', '导出', 580, 513),
    p('p-op', '操作靠', 420, 558),
    p('p-cost', '代价用…度量', 680, 558),
    p('p-design', '设计取决于', 400, 633),
    p('p-derive-l', '导出', 255, 695),

    // 事实和程序
    c('f1', '顺序表按位置访问是 O(1)，\n插入要移动后面的元素', 250, 823),
    c('f2', '链表插入只改指针，\n但要先找到位置', 540, 823),
    p('p-make-f', '生成', 330, 780),
  ],
  props: [
    { s: 'understand', p: 'p-is', o: 'org' },
    { s: 'org', p: 'p-top', o: 'big' },
    // 学科大图景
    { s: 'big', p: 'p-obj', o: 'obj' },
    { s: 'obj', p: 'p-ask1', o: 'q1' },
    { s: 'q1', p: 'p-ask2', o: 'q2' },
    { s: 'q2', p: 'p-ask3', o: 'q3' },
    { s: 'q1', p: 'p-solve1', o: 'i1' },
    { s: 'q2', p: 'p-solve2', o: 'i2' },
    { s: 'q3', p: 'p-solve3', o: 'i3' },
    // 大图景到概念
    { s: 'big', p: 'p-gen-concept', o: 'concept' },
    { s: 'i1', p: 'p-make1', o: 'adt' },
    { s: 'i2', p: 'p-make2', o: 'store' },
    { s: 'i3', p: 'p-make3', o: 'time' },
    // 学科概念
    { s: 'adt', p: 'p-rep', o: 'store' }, // 原图 13a
    { s: 'adt', p: 'p-op', o: 'algo' }, // 原图 13b
    { s: 'algo', p: 'p-cost', o: 'time' }, // 原图 22
    { s: 'algo', p: 'p-design', o: 'logic' }, // 原图 21a
    { s: 'logic', p: 'p-derive-l', o: 'linear' },
    { s: 'logic', p: 'p-derive-l', o: 'tree' },
    { s: 'store', p: 'p-derive-s', o: 'hash' },
    // 概念到事实和程序
    { s: 'concept', p: 'p-gen-facts', o: 'facts' },
    { s: 'linear', p: 'p-make-f', o: 'f1' },
    { s: 'linear', p: 'p-make-f', o: 'f2' },
    // 亮点：和模板一样，全图唯一向上的线
    { s: 'concept', p: 'p-embody', o: 'big', core: true },
  ],
};

// ---------- 第 4 张小图：挂在大图的“顺序表、链表”下面，12 个概念（其中 2 个追问）、14 条命题，全部照搬 ----------

export const DS_SMALL: MapDef = {
  focus: '同一个线性表，为什么要顺序表和链表两种实现？',
  label: '《数据结构》的第 4 张小图：顺序表与链表',
  viewBox: '30 0 860 572',
  k: { wide: K, narrow: K },
  boxes: [
    c('list', '线性表', 438, 30, CORE_TERM),
    c('adj', '逻辑上的相邻关系', 438, 105),
    c('seq', '顺序存储\n（位置相邻）', 100, 105, CORE_TERM),
    c('link', '链式存储\n（指针）', 776, 105, CORE_TERM),
    c('sq', '顺序表', 100, 207, CORE_TERM),
    c('ll', '链表', 776, 207, CORE_TERM),
    c('acc', '按位置访问', 438, 207),
    c('insdel', '插入、删除', 438, 310),
    c('space', '存储空间', 438, 405),
    c('need', '需要哪些操作\n及其频度', 438, 516),
    c('q1', '链表插入只改指针，\n可是先得找到位置：\n这笔账该怎么算？', 800, 402, ASK),
    c('q2', '如果只在表的一端插入和删除，\n两种实现还有差别吗？', 755, 522, ASK),
    p('lp1', '元素一个接一个，要表示的是', 438, 67),
    p('lp2a', '靠位置相邻来表示', 269, 105),
    p('lp2b', '靠指针来表示', 607, 105),
    p('lp3a', '得到', 100, 158),
    p('lp3b', '得到', 776, 158),
    p('lp4a', 'O(1)：地址\n可以直接算出', 269, 207),
    p('lp4b', 'O(n)：要从头\n顺着指针找', 607, 207),
    p('lp5a', 'O(n)：要移动\n后面的元素', 269, 252),
    p('lp5b', '只改指针；但按序号\n插入要先找到位置', 607, 252),
    p('lp6a', '容量要事先定或再分配，\n可能浪费', 285, 330),
    p('lp6b', '用多少占多少，但\n每个结点多一个指针', 591, 330),
    p('lp7', '三项各有得失，\n所以选哪个取决于', 438, 460),
    p('lpq1', '想一想', 790, 305),
    p('lpq2', '接着想', 597, 522),
  ],
  props: [
    { s: 'list', p: 'lp1', o: 'adj' },
    { s: 'adj', p: 'lp2a', o: 'seq' },
    { s: 'adj', p: 'lp2b', o: 'link' },
    { s: 'seq', p: 'lp3a', o: 'sq' },
    { s: 'link', p: 'lp3b', o: 'll' },
    { s: 'sq', p: 'lp4a', o: 'acc' },
    { s: 'll', p: 'lp4b', o: 'acc' },
    { s: 'sq', p: 'lp5a', o: 'insdel' },
    { s: 'll', p: 'lp5b', o: 'insdel' },
    { s: 'sq', p: 'lp6a', o: 'space' },
    { s: 'll', p: 'lp6b', o: 'space' },
    { s: 'space', p: 'lp7', o: 'need' },
    { s: 'll', p: 'lpq1', o: 'q1' },
    { s: 'need', p: 'lpq2', o: 'q2' },
  ],
};

/** 测试用：这一节的图 */
export const EXAMPLE_MAPS: Record<string, MapDef> = { DS_ORG, DS_SMALL };

import { CORE_TERM, HIGHLIGHT_PHRASE, type Item } from './draw';
import type { MapDef } from './PropMap';

/*
 * 照搬自 cmap 仓库（D:\code\systematic_learning）的 web/src/pages/welcome/maps.ts。
 * 以 cmap 仓库为准：那边的 UNDERSTANDING 改了，把这一张照着改过来。
 *
 * 本站只留首屏这一张（首页「研究」在用）；其余几张连同完整介绍只在 cmap 应用的首页，不再抄过来。
 * 每个概念、每条命题都要能在吴金闪《概念地图学习与教学方法》里找到出处，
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

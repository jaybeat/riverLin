/*
 * 概念地图的默认外观和节点尺寸模型。
 * 取自 cmap 仓库（D:\code\systematic_learning）的 shared/src/style.ts，只留首页画图用到的部分。
 * 以 cmap 仓库为准：那边的默认外观改了，这里跟着改。
 */

export type LineKind = 'solid' | 'dotted' | 'dashed' | 'dash-dot' | 'dash-dot-dot' | 'none';
export type NodeShape = 'rectangle' | 'rounded-rectangle' | 'oval';

/** 每一项都有值的节点外观（圆弧只对圆角矩形有意义，可以没有） */
export type FullBox = {
  fontFamily: string;
  fontSize: number;
  color: string;
  bold: boolean;
  italic: boolean;
  underline: boolean;
  margin: number;
  bg: string;
  border: string;
  borderWidth: number;
  borderStyle: LineKind;
  shape: NodeShape;
  arc?: number;
};

/** 亮点（作者手动标记的长程连接）的强调色 */
export const HIGHLIGHT_COLOR = '#e4572e';

/** 内置的默认样式表：CmapTools 的默认外观 */
export const DEFAULT_SHEET: { bg: string; concept: FullBox; phrase: FullBox; line: { color: string; width: number } } = {
  bg: '#ffffff',
  concept: {
    fontFamily: 'Microsoft YaHei',
    fontSize: 12,
    color: '#000000',
    bold: false,
    italic: false,
    underline: false,
    margin: 4,
    bg: '#edf4f6',
    border: '#000000',
    borderWidth: 1,
    borderStyle: 'solid',
    shape: 'rounded-rectangle',
    arc: 15,
  },
  phrase: {
    fontFamily: 'Microsoft YaHei',
    fontSize: 11,
    color: '#000000',
    bold: false,
    italic: false,
    underline: false,
    margin: 1,
    bg: '#ffffff',
    border: 'rgba(0,0,0,0)',
    borderWidth: 1,
    borderStyle: 'solid',
    shape: 'rectangle',
  },
  line: { color: '#000000', width: 1 },
};

// ---------- 节点盒子的尺寸模型 ----------
// 由 CmapTools 7.01 导出的真实文件反推：
//   宽 = 文字宽 + 2 × (margin + 形状留白)
//   高 = 文字高 + 2 × (margin + 形状留白)，文字高 = 行数 × 行高 − 行高 / 4，行高 = 字号 × 4/3
// 边框画在盒子里面，不额外占尺寸。

/** 圆角矩形的圆弧直径 */
export const DEFAULT_ARC = 15;
/** 行高相对字号的倍数 */
export const LINE_HEIGHT = 4 / 3;

/** 形状在文字四周每一侧额外留出的空白（px） */
export function shapeInset(shape: NodeShape, arc: number = DEFAULT_ARC): number {
  if (shape === 'rounded-rectangle') return Math.round(arc / 2) / 2;
  if (shape === 'oval') return 8;
  return 0;
}

/** 形状对应的 CSS 圆角 */
export function shapeRadius(shape: NodeShape, arc: number = DEFAULT_ARC): string {
  if (shape === 'rounded-rectangle') return `${arc / 2}px`;
  return shape === 'oval' ? '50%' : '0px';
}

/** 不靠浏览器估一个节点的宽高 */
export function estimateBox(label: string, box: FullBox): { w: number; h: number } {
  const lines = label.split('\n');
  const charWidth = (ch: string) => (ch.codePointAt(0)! > 0x2e7f ? 1 : 0.55);
  const textWidth = Math.max(0, ...lines.map((l) => [...l].reduce((sum, ch) => sum + charWidth(ch), 0))) * box.fontSize;
  const lineHeight = box.fontSize * LINE_HEIGHT;
  const pad = 2 * (box.margin + shapeInset(box.shape, box.arc));
  return { w: Math.round(textWidth + pad), h: Math.round(lines.length * lineHeight - lineHeight / 4 + pad) };
}

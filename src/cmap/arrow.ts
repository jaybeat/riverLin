/*
 * 连线末端的箭头。取自 cmap 仓库的 web/src/editor/arrow.ts，只留首页画图用到的部分。
 */

export type Pt = { x: number; y: number };

/** 箭头的长和宽（像素，线宽为 1 时）：CmapTools 那种细长实心三角 */
export const ARROW_LENGTH = 10;
export const ARROW_WIDTH = 7;

/** 保留两位小数；顺手把 -0 变成 0 */
const r = (n: number) => Math.round(n * 100) / 100 || 0;

/**
 * 实心三角箭头：尖在 tip，沿 from→tip 方向。
 * 返回三角形的三个顶点（给 <polygon points>）和底边中点 base——线段画到 base 为止，免得线头从箭尖里戳出来。
 */
export function arrowHead(from: Pt, tip: Pt, length: number, width: number): { points: string; base: Pt } | null {
  const dx = tip.x - from.x;
  const dy = tip.y - from.y;
  const dist = Math.hypot(dx, dy);
  if (dist === 0) return null;
  const ux = dx / dist;
  const uy = dy / dist;
  const len = Math.min(length, dist);
  const bx = tip.x - ux * len;
  const by = tip.y - uy * len;
  const hw = width / 2;
  const base = { x: r(bx), y: r(by) };
  const points = [
    [tip.x, tip.y],
    [bx - uy * hw, by + ux * hw],
    [bx + uy * hw, by - ux * hw],
  ]
    .map(([x, y]) => `${r(x)},${r(y)}`)
    .join(' ');
  return { points, base };
}

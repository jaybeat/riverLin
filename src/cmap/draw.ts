import { useEffect, useState } from 'react';
import { DEFAULT_SHEET, HIGHLIGHT_COLOR, estimateBox, shapeRadius, type FullBox } from './sheet';
import { ARROW_LENGTH, ARROW_WIDTH, arrowHead, type Pt } from './arrow';

/*
 * 图的画法，和 cmap 画布完全一样（CmapTools 的外观）：颜色、字体、框的尺寸、圆角、箭头都取自 DEFAULT_SHEET。
 * 只是整体按比例 k 放大（画布上概念是 12px）。
 * 取自 cmap 仓库的 web/src/pages/welcome/draw.tsx；节点组件 BoxView 拆到了 BoxView.tsx（本站的 lint 要求组件单独成文件）。
 */

export type Kind = 'concept' | 'phrase';
/** 盖在默认外观上的个别外观，和图里节点自己的外观是一回事 */
export type Look = Partial<Pick<FullBox, 'bg' | 'bold' | 'color' | 'border' | 'borderWidth' | 'borderStyle'>>;
/** 图上的一个框；text 里的 \n 是换行，和画布上多行概念一样 */
export type Item = { id: string; text: string; x: number; y: number; kind: Kind; look?: Look };

/** 作者在自己的图里用浅黄底粗体标核心术语 */
export const CORE_TERM: Look = { bg: '#ffefbd', bold: true };
/** “亮点”（作者标出的长程连接）的连接词：同色粗体字、同色边框 */
export const HIGHLIGHT_PHRASE: Look = { bold: true, color: HIGHLIGHT_COLOR, border: HIGHLIGHT_COLOR, borderWidth: 1.5 };
/** 作者在自己的图里用白底粗体写焦点问题 */
export const FOCUS: Look = { bg: '#ffffff', bold: true };
/** 追问：留给读者想的问题。红字、红色虚线框 */
export const ASK: Look = { color: '#c02030', bg: '#ffffff', border: '#c02030', borderWidth: 2, borderStyle: 'dashed' };
/** 亮点连线的粗细，和画布一样 */
export const HIGHLIGHT_WIDTH = 2.6;

export const family = (name: string) => `"${name}", sans-serif`;

/** 按画布的盒子模型算出一个节点放大 k 倍后的外观和宽高 */
export function sized(it: Item, k: number) {
  const base = it.kind === 'concept' ? DEFAULT_SHEET.concept : DEFAULT_SHEET.phrase;
  const box: FullBox = {
    ...base,
    ...it.look,
    fontSize: base.fontSize * k,
    margin: base.margin * k,
    borderWidth: (it.look?.borderWidth ?? base.borderWidth) * k,
    arc: base.arc === undefined ? undefined : base.arc * k,
  };
  const { w, h } = estimateBox(it.text, box);
  return { box, w, h, r: parseFloat(shapeRadius(box.shape, box.arc)) };
}

/** 从 a 的中心指向 b 的中心的直线，与 a 的矩形边框的交点 */
export function borderPoint(it: Item, k: number, toward: Pt): Pt {
  const { w, h } = sized(it, k);
  const dx = toward.x - it.x;
  const dy = toward.y - it.y;
  const t = 1 / Math.max(Math.abs(dx) / (w / 2), Math.abs(dy) / (h / 2));
  return { x: it.x + dx * t, y: it.y + dy * t };
}

/** 连线：两头落在框边上；要箭头时线画到箭头底边为止 */
export function edgeGeom(a: Item, b: Item, k: number, highlight: boolean, withArrow: boolean) {
  const p = borderPoint(a, k, b);
  const q = borderPoint(b, k, a);
  const width = highlight ? HIGHLIGHT_WIDTH : DEFAULT_SHEET.line.width;
  const scale = Math.max(1, width / 2) * k;
  const head = withArrow ? arrowHead(p, q, ARROW_LENGTH * scale, ARROW_WIDTH * scale) : null;
  return {
    p,
    end: head ? head.base : q,
    head,
    color: highlight ? HIGHLIGHT_COLOR : DEFAULT_SHEET.line.color,
    width: width * k,
  };
}

export function useNarrow() {
  const query = '(max-width: 560px)';
  const [narrow, setNarrow] = useState(() => matchMedia(query).matches);
  useEffect(() => {
    const mq = matchMedia(query);
    const on = () => setNarrow(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return narrow;
}

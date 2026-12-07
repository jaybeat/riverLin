import { BoxView } from './BoxView';
import { FOCUS, edgeGeom, type Item } from './draw';
import { LAYERS } from './maps';

/*
 * 完整介绍页上两种不是整张概念地图的小图：三层金字塔、四个要素的插图。
 * 取自 cmap 仓库的 web/src/pages/Welcome.tsx。
 */

// ---------- 四个要素里的小图：按画布原尺寸（k = 1）画，四张图一样高、内容上下居中 ----------

type GlyphDef = { viewBox: string; items: Item[]; links: [from: string, to: string, highlight?: boolean][] };
export type GlyphKind = 'focus' | 'concept' | 'prop' | 'long';
const GLYPHS: Record<GlyphKind, GlyphDef> = {
  focus: {
    viewBox: '0 0 152 100',
    items: [{ id: 'q', text: '怎样才算理解了知识？', x: 74, y: 50, kind: 'concept', look: FOCUS }],
    links: [],
  },
  concept: {
    viewBox: '0 0 44 100',
    items: [{ id: 'c', text: '水', x: 20, y: 50, kind: 'concept' }],
    links: [],
  },
  prop: {
    viewBox: '0 0 156 100',
    items: [
      { id: 'a', text: '水', x: 18, y: 50, kind: 'concept' },
      { id: 'p', text: '可以解', x: 76, y: 50, kind: 'phrase' },
      { id: 'b', text: '渴', x: 134, y: 50, kind: 'concept' },
    ],
    links: [
      ['a', 'p'],
      ['p', 'b'],
    ],
  },
  long: {
    viewBox: '0 0 160 100',
    items: [
      { id: 'r', text: 'A', x: 80, y: 16, kind: 'concept' },
      { id: 'b1', text: 'B', x: 36, y: 50, kind: 'concept' },
      { id: 'b2', text: 'C', x: 124, y: 50, kind: 'concept' },
      { id: 'l1', text: 'D', x: 14, y: 84, kind: 'concept' },
      { id: 'l2', text: 'E', x: 58, y: 84, kind: 'concept' },
      { id: 'l3', text: 'F', x: 146, y: 84, kind: 'concept' },
    ],
    links: [
      ['r', 'b1'],
      ['r', 'b2'],
      ['b1', 'l1'],
      ['b1', 'l2'],
      ['b2', 'l3'],
      ['l2', 'b2', true],
    ],
  },
};

/** 四个要素里的小插图，和整张图同一种画法 */
export function Glyph({ kind }: { kind: GlyphKind }) {
  const def = GLYPHS[kind];
  const items = new Map(def.items.map((it) => [it.id, it]));
  return (
    <svg className="welcome-glyph" viewBox={def.viewBox} aria-hidden="true">
      {def.links.map(([from, to, highlight]) => {
        const b = items.get(to)!;
        const g = edgeGeom(items.get(from)!, b, 1, !!highlight, b.kind === 'concept');
        return (
          <g key={`${from}>${to}`}>
            <line x1={g.p.x} y1={g.p.y} x2={g.end.x} y2={g.end.y} stroke={g.color} strokeWidth={g.width} />
            {g.head && <polygon points={g.head.points} fill={g.color} />}
          </g>
        );
      })}
      {def.items.map((it) => (
        <BoxView key={it.id} it={it} k={1} />
      ))}
    </svg>
  );
}

// ---------- 三层金字塔 ----------

/**
 * 不是概念地图，所以不用概念地图的框。层名和模板图的三个层节点是同一组（LAYERS），顺序一致。
 * 宽度表示多少；右边的箭头说清方向：上面少而核心，能生成下面量大而琐碎的知识，免得金字塔被读成“先打地基”。
 */
export function LayerPyramid() {
  const names = [...LAYERS];
  const cx = 100; // 金字塔的中轴
  const h = 52; // 每层的高
  const gap = 6; // 层与层之间的缝
  const mid = (i: number) => 4 + i * (h + gap) + h / 2; // 第 i 层的中线
  const ax = 226; // 箭头的位置
  const tx = ax + 14; // 箭头旁文字的左边
  const last = names.length - 1;
  return (
    <svg
      className="welcome-pyramid"
      viewBox="0 0 312 176"
      role="img"
      aria-label={`从上到下三层：${names.join('、')}。上面少而核心，能生成下面量大而琐碎的知识。`}
    >
      {names.map((name, i) => {
        const y = 4 + i * (h + gap);
        const a = 46 + i * 18; // 上边的半宽
        const b = a + 16; // 下边的半宽
        return (
          <g key={name}>
            <polygon className="tier" points={`${cx - a},${y} ${cx + a},${y} ${cx + b},${y + h} ${cx - b},${y + h}`} />
            <text className="name" x={cx} y={y + h / 2} textAnchor="middle" dominantBaseline="central">
              {name}
            </text>
          </g>
        );
      })}
      <line className="flow" x1={ax} y1={mid(0) - 12} x2={ax} y2={mid(last) + 4} />
      <polygon className="flow-head" points={`${ax - 5},${mid(last) + 4} ${ax + 5},${mid(last) + 4} ${ax},${mid(last) + 14}`} />
      <text className="note" x={tx} y={mid(0)} dominantBaseline="central">
        少而核心
      </text>
      <text className="gen" x={tx} y={(mid(0) + mid(last)) / 2} dominantBaseline="central">
        生成
      </text>
      <text className="note" x={tx} y={mid(last)} dominantBaseline="central">
        量大，琐碎
      </text>
    </svg>
  );
}

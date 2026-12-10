import { Fragment, useState, type CSSProperties } from 'react';
import { DEFAULT_SHEET, HIGHLIGHT_COLOR, shapeRadius } from './sheet';
import { BoxView } from './BoxView';
import { FOCUS, edgeGeom, family, useNarrow, type Item } from './draw';

/*
 * 一张概念地图：先淡入概念和连词，再按命题的顺序一段段画出连线；
 * 指到哪条命题，就在图下读出哪句话，平时读出作者标出的亮点那句。
 * 取自 cmap 仓库的 web/src/pages/welcome/PropMap.tsx，去掉了子图徽章（这里的图都不用）。
 */

/** 命题：概念 —连词→ 概念。顺序就是进页面时连线画出来的顺序。core 是图里的亮点（长程连接） */
export type Prop = { s: string; p: string; o: string; core?: boolean };
/** 层：从 top 往下一直到下一层的 top 都算这一层，层与层之间画一条分隔线。label 是图左侧竖排的层名，可以不写 */
export type Band = { label?: string; top: number };

export type MapDef = {
  focus: string;
  /** 给读屏用的一句话 */
  label: string;
  viewBox: string;
  boxes: Item[];
  props: Prop[];
  bands?: Band[];
  /** 放大倍数：宽屏、窄屏（手机上整张图会缩小，所以放得更大一些，位置不变） */
  k: { wide: number; narrow: number };
};

// 把命题拆成线段；“学习—为了”这样被两个命题共用的线段只画一次。指向概念的一段画箭头
type Seg = { key: string; from: string; to: string; core: boolean; props: number[]; order: number; arrow: boolean };
function segments(props: Prop[]): Seg[] {
  const segs: Seg[] = [];
  props.forEach((pr, i) => {
    for (const [from, to] of [
      [pr.s, pr.p],
      [pr.p, pr.o],
    ]) {
      const key = `${from}>${to}`;
      const seen = segs.find((s) => s.key === key);
      if (seen) {
        seen.props.push(i);
        seen.core ||= !!pr.core;
      } else segs.push({ key, from, to, core: !!pr.core, props: [i], order: segs.length, arrow: to === pr.o });
    }
  });
  return segs;
}

const STEP = 110; // 每段线相隔多少毫秒开始画
const BOX_STEP = 35; // 每个框相隔多少毫秒淡入

export function PropMap({ map, caption }: { map: MapDef; caption?: string }) {
  const k = useNarrow() ? map.k.narrow : map.k.wide;
  const [active, setActive] = useState<number | null>(null);
  const byId = new Map(map.boxes.map((b) => [b.id, b]));
  const segs = segments(map.props);
  // 平时读出亮点那句；几条亮点首尾相接时连成一句读（这一点 cmap 仓库的原版没有，是本站加的）；
  // 图没有标亮点（照搬别人的图时）就读第一句。指到哪条命题，只读那一条
  const cores = map.props.filter((p) => p.core);
  const chained = cores.every((p, i) => i === 0 || p.s === cores[i - 1].o);
  const idle = cores.length === 0 ? [map.props[0]] : chained ? cores : [cores[0]];
  const shown = active === null ? idle : [map.props[active]];
  const name = (id: string) => byId.get(id)!.text.replace(/\n/g, '');
  const lit = new Set<string>();
  if (active !== null) {
    const p = map.props[active];
    lit.add(p.s).add(p.p).add(p.o);
  }
  const boxIn = Math.max(500, map.boxes.length * BOX_STEP); // 框都淡入了才开始画线
  const [vx, vy, vw, vh] = map.viewBox.split(/\s+/).map(Number);

  const c = DEFAULT_SHEET.concept;
  const text = { fontFamily: family(c.fontFamily), color: c.color };
  return (
    <figure className="welcome-map" style={{ background: DEFAULT_SHEET.bg }}>
      {/* 焦点问题：按作者自己图里的写法，白底粗体黑框，放在图的上方 */}
      <div
        className="welcome-focus"
        style={{ ...text, background: FOCUS.bg, borderColor: c.border, borderWidth: c.borderWidth, borderRadius: shapeRadius(c.shape, c.arc) }}
      >
        焦点问题：{map.focus}
      </div>
      <svg viewBox={map.viewBox} role="img" aria-label={`概念地图：${map.label}`}>
        {map.bands && (
          <g className="wm-bands" aria-hidden="true">
            {map.bands.map((b, i) => {
              const next = map.bands![i + 1]?.top ?? vy + vh;
              return (
                <g key={i}>
                  {i > 0 && <line x1={vx} x2={vx + vw} y1={b.top} y2={b.top} />}
                  {b.label && (
                    <text x={vx + 8 * k} y={(b.top + next) / 2} fontSize={11 * k} style={{ writingMode: 'vertical-rl' }} dominantBaseline="central" textAnchor="middle">
                      {b.label}
                    </text>
                  )}
                </g>
              );
            })}
          </g>
        )}
        <g className="wm-lines">
          {segs.map((s) => {
            const g = edgeGeom(byId.get(s.from)!, byId.get(s.to)!, k, s.core, s.arrow);
            const on = active !== null && s.props.includes(active);
            return (
              <g
                key={s.key}
                className={`wm-seg ${active !== null && !on ? 'dim' : ''}`}
                style={{ '--d': `${boxIn + s.order * STEP}ms` } as CSSProperties}
              >
                <line x1={g.p.x} y1={g.p.y} x2={g.end.x} y2={g.end.y} stroke={g.color} strokeWidth={g.width} pathLength={1} />
                {g.head && <polygon className="wm-arrow" points={g.head.points} fill={g.color} />}
              </g>
            );
          })}
        </g>
        {map.boxes.map((b, i) => (
          <g
            key={b.id}
            className={`wm-box ${active !== null && !lit.has(b.id) ? 'dim' : ''}`}
            style={{ '--d': `${i * BOX_STEP}ms` } as CSSProperties}
          >
            <BoxView it={b} k={k} />
          </g>
        ))}
        {/* 看不见的粗线，只用来接住鼠标和手指：指到哪条命题，就读出哪句话 */}
        <g className="wm-hits" onMouseLeave={() => setActive(null)}>
          {map.props.map((pr, i) => {
            const pts = [pr.s, pr.p, pr.o].map((id) => byId.get(id)!).map((b) => `${b.x},${b.y}`);
            return <polyline key={i} points={pts.join(' ')} onMouseEnter={() => setActive(i)} onClick={() => setActive(i)} />;
          })}
        </g>
      </svg>
      <figcaption className="welcome-sentence" style={text} aria-live="polite">
        <b>{name(shown[0].s)}</b>
        {shown.map((pr) => (
          <Fragment key={pr.p}>
            <span className="welcome-sentence-phrase" style={pr.core ? { color: HIGHLIGHT_COLOR } : undefined}>
              {name(pr.p)}
            </span>
            <b>{name(pr.o)}</b>
          </Fragment>
        ))}
      </figcaption>
      {caption && <p className="welcome-map-note">{caption}</p>}
    </figure>
  );
}

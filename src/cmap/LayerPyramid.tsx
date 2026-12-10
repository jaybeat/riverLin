import { LAYERS } from './maps';

/**
 * 三层金字塔：一门学科的知识从上到下分三层。放在首页“研究”第二块的文字旁边，先交代有哪三层，
 * 下面的概念地图再讲三层怎么连。
 *
 * 手工移植自 cmap 仓库 web/src/pages/Welcome.tsx 的 LayerPyramid（它写在页面组件里，同步脚本复制不了），
 * 那边改了画法，这里照着改。层名取自同步来的 LAYERS，和下面那张概念地图的三个层节点是同一组。
 *
 * 不是概念地图，所以不用概念地图的框。宽度表示多少；右边的箭头说清方向：
 * 上面少而核心，能生成下面量大而琐碎的知识，免得金字塔被读成“先打地基”。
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

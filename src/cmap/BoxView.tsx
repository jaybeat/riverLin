import { LINE_HEIGHT } from './sheet';
import { family, sized, type Item } from './draw';

/** 节点：边框画在盒子里面（和画布的 CSS 边框一样），所以矩形往里收半个线宽 */
export function BoxView({ it, k }: { it: Item; k: number }) {
  const { box, w, h, r } = sized(it, k);
  const bw = box.borderWidth;
  const lines = it.text.split('\n');
  const lh = box.fontSize * LINE_HEIGHT;
  return (
    <>
      <rect
        x={it.x - w / 2 + bw / 2}
        y={it.y - h / 2 + bw / 2}
        width={w - bw}
        height={h - bw}
        rx={Math.max(0, r - bw / 2)}
        fill={box.bg}
        stroke={box.border}
        strokeWidth={bw}
        strokeDasharray={box.borderStyle === 'dashed' ? `${bw * 3} ${bw * 2}` : undefined}
      />
      <text
        x={it.x}
        y={it.y}
        dominantBaseline="central"
        textAnchor="middle"
        fontFamily={family(box.fontFamily)}
        fontSize={box.fontSize}
        fontWeight={box.bold ? 700 : 400}
        fill={box.color}
      >
        {lines.length === 1
          ? it.text
          : lines.map((l, i) => (
              <tspan key={i} x={it.x} y={it.y + (i - (lines.length - 1) / 2) * lh}>
                {l}
              </tspan>
            ))}
      </text>
    </>
  );
}

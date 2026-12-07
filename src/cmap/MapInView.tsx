import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { PropMap, type MapDef } from './PropMap';

/**
 * 滚到眼前才把图画出来：图的淡入和连线动画只在挂载时放一次，不在首屏的图要等看得见了再挂载。
 * 没挂载时先占一块差不多大的白纸，免得下面的内容跳动太多。
 */
export function MapInView({ map, caption }: { map: MapDef; caption?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  const [, , w, h] = map.viewBox.split(/\s+/).map(Number);
  return (
    <div ref={ref}>
      {inView ? (
        <PropMap map={map} caption={caption} />
      ) : (
        <div className="welcome-map" style={{ background: '#ffffff', aspectRatio: `${w} / ${h + 120}` }} aria-hidden="true" />
      )}
    </div>
  );
}

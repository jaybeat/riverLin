import type { ReactNode } from 'react'
import { MapInView } from '../cmap/MapInView'
import { DS_FULL, DS_ORG } from '../cmap/example'
import { useNarrow } from '../cmap/draw'
import { WHY_UNDERSTAND, WHY_UNDERSTAND_TALL } from '../cmap/home'
import { LayerPyramid } from '../cmap/LayerPyramid'
import { TEMPLATE } from '../cmap/maps'
import type { MapDef } from '../cmap/PropMap'
import { RESEARCH_PARTS } from '../data/homeSections'
import '../cmap/cmap.css'

/*
 * 首页的“研究”：人怎样才算真正理解一门学科。分三块，每块一个问题、一段话、一张概念地图：
 *   1 为什么要理解，理解是什么   2 怎样真正理解一门学科   3 一个例子：《数据结构》
 * 第二块的文字旁边还有一张三层金字塔（LayerPyramid）：先交代知识有哪三层，概念地图再讲三层怎么连。
 * 第二、三张图是概念地图应用首页的原图（src/cmap/maps.ts、example.ts，用 npm run sync:cmap 同步，不手改）；
 * 文字每块一两句，只写图说不了的结论和否定，不复述图里的命题：一来和图重复，二来那边改了图这边的话就过时。
 * 更细的介绍（真实的小图、概念地图的四个要素）在应用首页，末尾链接过去。
 * 做成的产品在下面的“项目”里。标了 ¹ 的句子受吴金闪《概念地图学习与教学方法》启发，署名在页尾。
 */

/** 概念地图应用的首页。带 #/welcome：根地址对已登录的人会进工作页 */
const CMAP_WELCOME = 'https://cmap.riverlin.me/#/welcome'
/** 《数据结构：从问题到表示》课程 */
const COURSE = 'https://learn.riverlin.me/'

/** 引用的小标 */
function Cite() {
  return <sup className="home-cite">1</sup>
}

/** 一块：问题、一段话，后面跟图和链接。aside 是放在那段话旁边的小图（窄屏上排到话的下面） */
function Part({
  no,
  part,
  text,
  aside,
  children,
}: {
  no: number
  /** 小标题和锚点，取自 data/homeSections.ts，侧边目录用的是同一份 */
  part: { id: string; title: string }
  text: ReactNode
  aside?: ReactNode
  children: ReactNode
}) {
  const { id, title } = part
  return (
    <div id={id} className="home-part">
      <h3>
        <span className="home-part-no">{no}</span>
        {title}
      </h3>
      {aside ? (
        <div className="home-part-row">
          <p className="home-part-text">{text}</p>
          {aside}
        </div>
      ) : (
        <p className="home-part-text">{text}</p>
      )}
      {children}
    </div>
  )
}

/** 图和图下的一行提示。wide：节点多、窄屏上不放大字的图，窄屏上改成左右滑动 */
function Figure({ map, caption, hint, wide }: { map: MapDef; caption: string; hint: string; wide?: boolean }) {
  return (
    <>
      <div className={wide ? 'home-figure home-figure-wide' : 'home-figure'}>
        {/* 换了一套坐标（第一张图随屏宽换）就重新挂载，连线的动画才从头画 */}
        <MapInView key={map.viewBox} map={map} caption={caption} />
      </div>
      <p className="welcome-hint">
        {wide && <span className="home-swipe">左右滑动看整张图；</span>}
        {hint}
      </p>
    </>
  )
}

function Out({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="link" href={href} target="_blank" rel="noopener noreferrer">
      {children} ↗
    </a>
  )
}

export default function Research() {
  // 第一张图有两套坐标：宽屏横排，和另外两张一样铺满图框；手机上竖排，字才够大
  const narrow = useNarrow()
  return (
    <section id="research" className="home-section">
      <h2 className="home-title">研究</h2>
      <p className="home-lead">人怎样才算真正理解一门学科？分三步回答。</p>

      <Part
        no={1}
        part={RESEARCH_PARTS.why}
        text={
          <>
            AI 越强，人越需要更深、更广的理解：AI
            的产出对不对、怎么用，仍要靠人判断。理解不是收集和记忆一条条知识，它的外在形式是知识的组织方式
            <Cite />
            。
          </>
        }
      >
        <Figure
          map={narrow ? WHY_UNDERSTAND_TALL : WHY_UNDERSTAND}
          caption="下半张图（理解是什么、不是什么）据吴金闪《概念地图学习与教学方法》第 2.1、2.2 节的正文整理；AI 这条线是我自己的判断。"
          hint="指向图中任意一条连线，读出它说的那句话"
        />
      </Part>

      <Part
        no={2}
        part={RESEARCH_PARTS.how}
        aside={<LayerPyramid />}
        text={
          <>
            一门学科的知识联系起来之后，不再是平铺的条目，而显出三层；少量上层知识能生成大量下层知识
            <Cite />
            。
          </>
        }
      >
        <Figure
          wide
          map={TEMPLATE}
          caption="据吴金闪《概念地图学习与教学方法》第 2.2、6.1、9.1 节整理，书中没有这张图。三层的分法和“生成”的说法来自这本书后来的版本。"
          hint="指向任意一条连线，读出它说的那句话"
        />
      </Part>

      <Part
        no={3}
        part={RESEARCH_PARTS.example}
        text="拿《数据结构》照着做了一遍，下面是这门课的三层。整门课画成了 1 张大图和 21 张小图。"
      >
        <Figure
          wide
          map={DS_ORG}
          caption="按上一张图的样子整理。研究对象、三个基本问题和各自的方法取自这门课的大图景；哪些概念算基本、哪些算导出，是我的整理。"
          hint="横着看是三个基本问题，竖着看是三层；指向任意一条连线，读出它说的那句话"
        />
        <div className="home-entries">
          <Out href={DS_FULL}>打开整门课的图</Out>
          <Out href={COURSE}>去上这门课</Out>
        </div>
      </Part>

      <div className="home-entries home-entries-end">
        <Out href={CMAP_WELCOME}>在概念地图应用的首页读更细的介绍</Out>
      </div>
    </section>
  )
}

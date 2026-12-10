import type { ReactNode } from 'react'
import { MapInView } from '../cmap/MapInView'
import { DS_FULL, DS_ORG } from '../cmap/example'
import { WHY_UNDERSTAND } from '../cmap/home'
import { TEMPLATE } from '../cmap/maps'
import type { MapDef } from '../cmap/PropMap'
import '../cmap/cmap.css'

/*
 * 首页的“研究”：人怎样才算真正理解一门学科。分三块，每块一个问题、一段话、一张概念地图：
 *   1 为什么要理解，理解是什么   2 怎样理解一门学科   3 一个例子：《数据结构》
 * 第二、三张图是概念地图应用首页的原图（src/cmap/maps.ts、example.ts，用 npm run sync:cmap 同步，不手改）；
 * 文字只写稳定的结论，不复述图里的细节，免得那边改了图这边的话就过时。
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

/** 一块：问题、一段话，后面跟图和链接 */
function Part({ no, title, text, children }: { no: number; title: string; text: ReactNode; children: ReactNode }) {
  return (
    <div className="home-part">
      <h3>
        <span className="home-part-no">{no}</span>
        {title}
      </h3>
      <p className="home-part-text">{text}</p>
      {children}
    </div>
  )
}

/**
 * 图和图下的一行提示。
 * wide：节点多、窄屏上不放大字的图，窄屏上改成左右滑动；slim：窄而高的图，宽屏上不撑满，免得字太大、图太高
 */
function Figure({ map, caption, hint, wide, slim }: { map: MapDef; caption: string; hint: string; wide?: boolean; slim?: boolean }) {
  return (
    <>
      <div className={`home-figure${wide ? ' home-figure-wide' : ''}${slim ? ' home-figure-slim' : ''}`}>
        <MapInView map={map} caption={caption} />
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
  return (
    <section id="research" className="home-section">
      <h2 className="home-title">研究</h2>
      <p className="home-lead">人怎样才算真正理解一门学科？分三步回答。</p>

      <Part
        no={1}
        title="为什么要理解，理解是什么"
        text={
          <>
            AI 能做的事越来越多，产出也越来越多；这些产出对不对、怎么用，仍要靠人判断，而判断依赖理解。所以 AI
            越强，人越需要更深、更广的理解。理解不是收集、记录和记忆一条条知识，那是机械式学习，攒下的正是 AI
            随时能给的；理解的外在形式是知识的组织方式，而组织方式依赖于知识之间的联系
            <Cite />
            。概念地图把这些联系画出来。
          </>
        }
      >
        <Figure
          slim
          map={WHY_UNDERSTAND}
          caption="下半张图（理解是什么、不是什么）据吴金闪《概念地图学习与教学方法》第 2.1、2.2 节的正文整理；AI 这条线是我自己的判断。"
          hint="指向图中任意一条连线，读出它说的那句话"
        />
      </Part>

      <Part
        no={2}
        title="怎样理解一门学科"
        text={
          <>
            把一门学科的知识分三层组织起来：学科大图景、学科概念、事实和程序。越往上越少，却能生成下面的大部分
            <Cite />
            ；下层又是上层的具体体现。再用概念地图把联系画出来：一张大图加许多张小图，每张回答一个问题。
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
        title="一个例子：《数据结构》"
        text="拿《数据结构》照着做了一遍：研究对象、三个基本问题和各自的方法在最上层，由它们生成逻辑结构、存储结构、算法这些概念，再往下才是具体的事实。整门课画成了 1 张大图和 21 张小图。"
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

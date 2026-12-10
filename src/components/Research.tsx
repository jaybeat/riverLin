import type { ReactNode } from 'react'
import { MapInView } from '../cmap/MapInView'
import { UNDERSTANDING } from '../cmap/maps'
import '../cmap/cmap.css'

/*
 * 首页的“研究”：为什么重要、怎样才算理解、怎样构建理解，一行回答一个问题；
 * 配一张概念地图（cmap 首页的第一张）。完整的介绍不在本站，在概念地图应用的首页：
 * 本站原来抄过一份（/understanding），两边要手工同步，改了那边这边就过时，所以改成直接链接过去。
 * 做成的产品在下面的“项目”里。标了 ¹ 的句子受吴金闪《概念地图学习与教学方法》启发，署名在页尾。
 */

/** 概念地图应用的首页。带 #/welcome：根地址对已登录的人会进工作页 */
const CMAP_WELCOME = 'https://cmap.riverlin.me/#/welcome'

/** 引用的小标 */
function Cite() {
  return <sup className="home-cite">1</sup>
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="home-row">
      <h3>{label}</h3>
      <p>{children}</p>
    </div>
  )
}

export default function Research() {
  return (
    <section id="research" className="home-section">
      <h2 className="home-title">研究</h2>

      <Row label="为什么重要">
        AI 能随时给出任何一条知识。只会给答案的学习产品，让收集和记忆变得更容易，却没有让理解变得更容易；稀缺的是理解。
      </Row>
      <Row label="怎样才算理解">
        理解的外在形式，是知识的组织方式；其中最关键的，是知识之间的联系。
        <Cite />
      </Row>
      <Row label="怎样构建理解">
        把一门学科的知识分三层组织起来：学科大图景、学科概念、事实和程序，少量上层知识能生成大量下层知识。
        <Cite />
        {' '}
        再用概念地图把联系画出来：一张大图加许多张小图，每张回答一个问题。
      </Row>

      {/* 和 cmap 首屏一样，焦点问题和图下那句话居中。
          这张图是本站唯一一份抄来的：出自 cmap 仓库的 web/src/pages/welcome/maps.ts，那边改了这里要跟着改 */}
      <div className="home-figure">
        <MapInView
          map={UNDERSTANDING}
          caption="据吴金闪《概念地图学习与教学方法》第 2.1、2.2 节的正文整理，书中没有这张图。"
        />
        <p className="welcome-hint">指向图中任意一条连线，读出它说的那句话</p>
      </div>

      <div className="home-entries">
        <a className="link" href={CMAP_WELCOME} target="_blank" rel="noopener noreferrer">
          在概念地图应用的首页读完整介绍 ↗
        </a>
      </div>
    </section>
  )
}

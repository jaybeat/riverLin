import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { MapInView } from '../cmap/MapInView'
import { UNDERSTANDING } from '../cmap/maps'
import '../cmap/cmap.css'

/*
 * 首页的“研究”：为什么重要、怎样才算理解、怎样构建理解，一行回答一个问题；
 * 配一张概念地图（cmap 首页的第一张）。完整的介绍在 /understanding，做成的产品在下面的“项目”里。
 * 标了 ¹ 的句子受吴金闪《概念地图学习与教学方法》启发，署名在页尾的“关于”里。
 */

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
        AI 能替我们做的事越来越多，那我们是不是可以不用再学了？恰恰相反——它对人提出了更高的要求。当答案随手可得，重要的不再是记住多少知识、背下多少套路，而是能不能看懂现象背后的规律，长出 AI 替代不了的理解与判断——这也是一切创新的起点。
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

      {/* 和 cmap 首屏一样，焦点问题和图下那句话居中 */}
      <div className="home-figure">
        <MapInView
          map={UNDERSTANDING}
          caption="据吴金闪《概念地图学习与教学方法》第 2.1、2.2 节的正文整理，书中没有这张图。"
        />
        <p className="welcome-hint">指向图中任意一条连线，读出它说的那句话</p>
      </div>

      <div className="home-entries">
        <Link className="link" to="/understanding">
          阅读完整介绍 →
        </Link>
      </div>
    </section>
  )
}

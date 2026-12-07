import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { MapInView } from '../cmap/MapInView'
import { UNDERSTANDING } from '../cmap/maps'
import { DS_FULL } from '../cmap/example'
import '../cmap/cmap.css'

/*
 * 首页的“研究”：接着 Hero 的问题（学一个领域，到底什么才值得学）往下回答——
 * 怎样才算理解、怎样构建理解、做成了什么产品，再配一张概念地图（cmap 首页的第一张）。
 * 完整的介绍在 /understanding。标了 ¹ 的句子受吴金闪《概念地图学习与教学方法》启发，区块末尾署名。
 */

const CMAP_APP = 'https://cmap.riverlin.me'
const DS_COURSE = 'https://learn.riverlin.me/'

/** 引用的小标 */
function Cite() {
  return (
    <sup style={{ fontSize: '0.7em', color: 'var(--cmap-accent)', marginLeft: '1px' }}>1</sup>
  )
}

/** 一问一答：问题是 mono 小标，回答是正文 */
function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div style={{ padding: '16px 0', borderBottom: '1px solid var(--border)' }}>
      <h3
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '12px',
          fontWeight: 400,
          letterSpacing: '1px',
          color: 'var(--text-muted)',
          marginBottom: '6px',
        }}
      >
        {label}
      </h3>
      <p style={{ fontSize: '15px', lineHeight: 1.75, color: 'var(--text-secondary)' }}>
        {children}
      </p>
    </div>
  )
}

/** 回答里要强调的词，和课程区的写法一致 */
function Key({ children }: { children: ReactNode }) {
  return <strong style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{children}</strong>
}

/** 外链：mono 小字加细下划线，和 Hero 的链接一致 */
function Out({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '13px',
        color: 'var(--text-secondary)',
        borderBottom: '1px solid var(--border)',
        paddingBottom: '2px',
        transition: 'color 0.3s ease, border-color 0.3s ease',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget
        el.style.color = 'var(--text-primary)'
        el.style.borderColor = 'var(--text-muted)'
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget
        el.style.color = 'var(--text-secondary)'
        el.style.borderColor = 'var(--border)'
      }}
    >
      {children}
    </a>
  )
}

/** 正文里的链接：只加一条细下划线 */
function Inline({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{ color: 'var(--text-primary)', borderBottom: '1px solid var(--text-muted)' }}
    >
      {children}
    </a>
  )
}

export default function Research() {
  const navigate = useNavigate()
  return (
    <section
      id="research"
      style={{
        padding: '56px 24px',
        maxWidth: '720px',
        margin: '0 auto',
        scrollMarginTop: '72px',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5 }}
        style={{ marginBottom: '20px' }}
      >
        <p
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '12px',
            color: 'var(--text-muted)',
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            marginBottom: '8px',
          }}
        >
          Research
        </p>
        <h2
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(26px, 4.5vw, 34px)',
            fontWeight: 700,
            letterSpacing: '-0.5px',
            lineHeight: 1.15,
            color: 'var(--text-primary)',
          }}
        >
          怎样构建对知识的理解
        </h2>
      </motion.div>

      <div style={{ borderTop: '1px solid var(--border)' }}>
        <Row label="怎样才算理解">
          <Key>理解的外在形式，是知识的组织方式</Key>；其中最关键的，是知识之间的联系。
          <Cite />
        </Row>
        <Row label="怎样构建理解">
          把一门学科的知识分三层组织起来：<Key>学科大图景</Key>、<Key>学科概念</Key>、<Key>事实和程序</Key>
          ，少量上层知识能生成大量下层知识。
          <Cite />
          {' '}
          再用概念地图把联系画出来：一张大图加许多张小图，每张回答一个问题。
        </Row>
        <Row label="做成产品">
          按这套方法设计了一门完整的课
          <Inline href={DS_COURSE}>《数据结构：从问题到表示》</Inline>
          ，有图文、视频和题目，已上线并持续更新；下一步把它做成关卡地图加 AI 老师的学习产品。
          <Inline href={CMAP_APP}>概念地图应用</Inline>
          是画图用的工具，这门课的 22 张图就放在里面。
        </Row>
      </div>

      {/* 和 cmap 首屏一样，焦点问题和图下那句话居中 */}
      <div className="cmap-breakout" style={{ marginTop: '32px', textAlign: 'center' }}>
        <MapInView
          map={UNDERSTANDING}
          caption="据吴金闪《概念地图学习与教学方法》第 2.1、2.2 节的正文整理，书中没有这张图。"
        />
        <p className="welcome-hint">指向图中任意一条连线，读出它说的那句话</p>
      </div>

      <div
        style={{
          display: 'flex',
          gap: '20px',
          alignItems: 'center',
          flexWrap: 'wrap',
          marginTop: '28px',
        }}
      >
        <button
          onClick={() => navigate('/understanding')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontFamily: 'var(--font-mono)',
            fontSize: '13px',
            color: 'var(--bg-secondary)',
            background: 'var(--text-primary)',
            border: '1px solid var(--text-primary)',
            padding: '9px 18px',
            borderRadius: '40px',
            cursor: 'pointer',
            transition: 'opacity 0.25s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = '0.85'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = '1'
          }}
        >
          完整介绍
          <ArrowRight size={15} strokeWidth={1.5} />
        </button>
        <Out href={DS_COURSE}>《数据结构》课程</Out>
        <Out href={DS_FULL}>22 张概念地图</Out>
      </div>

      <p style={{ marginTop: '20px', fontSize: '12px', color: 'var(--text-muted)' }}>
        <span style={{ color: 'var(--cmap-accent)' }}>1</span>{' '}
        受吴金闪《概念地图学习与教学方法》启发。
      </p>
    </section>
  )
}

import { useEffect, useState, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react'
import { MapInView } from '../cmap/MapInView'
import { Glyph, LayerPyramid, type GlyphKind } from '../cmap/figures'
import { TEMPLATE, UNDERSTANDING } from '../cmap/maps'
import { DS_FULL, DS_ORG, DS_SMALL } from '../cmap/example'
import '../cmap/cmap.css'

/*
 * 完整介绍页：“怎样才算理解了一门学科”这个问题从提出到解决的全过程。
 * 四张图和它们的顺序照搬 cmap 首页（问题 → 知识的组织方式 → 《数据结构》的例子），
 * 多了“为什么重要”和“工具”两节。标了 ¹ 的句子受吴金闪《概念地图学习与教学方法》启发，页尾署名。
 */

const CMAP_APP = 'https://cmap.riverlin.me'

const PARTS: { kind: GlyphKind; name: string; desc: string }[] = [
  { kind: 'focus', name: '焦点问题', desc: '一张图要回答的那个问题。先问清楚，图才有方向。' },
  { kind: 'concept', name: '概念', desc: '图上的节点：一个词、一个短语，或一个公式。' },
  { kind: 'prop', name: '连词与命题', desc: '两个概念用一个连词连起来，读出来是一句完整的话。' },
  { kind: 'long', name: '长程连接', desc: '跨越层次的联系，往往是一张图里最深的洞见。' },
]

const pageVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.2, 0.8, 0.2, 1] as const },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.3 },
  },
}

/** 引用的小标 */
function Cite() {
  return (
    <sup style={{ fontSize: '0.7em', color: 'var(--cmap-accent)', marginLeft: '1px' }}>1</sup>
  )
}

/** 一节：小号标签加标题，和首页各区块的写法一致 */
function Section({ kicker, title, children }: { kicker: string; title: string; children: ReactNode }) {
  return (
    <section style={{ padding: '96px 0 0' }}>
      <p
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '12px',
          color: 'var(--text-muted)',
          letterSpacing: '1.5px',
          marginBottom: '12px',
        }}
      >
        {kicker}
      </p>
      <h2
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(24px, 3.4vw, 32px)',
          fontWeight: 600,
          letterSpacing: '-0.5px',
          lineHeight: 1.3,
          color: 'var(--text-primary)',
          marginBottom: '24px',
        }}
      >
        {title}
      </h2>
      {children}
    </section>
  )
}

function Lead({ children }: { children: ReactNode }) {
  return (
    <p
      style={{
        maxWidth: '720px',
        fontSize: '16px',
        lineHeight: 1.9,
        color: 'var(--text-secondary)',
      }}
    >
      {children}
    </p>
  )
}

/** 例子一节里每张图上面的小标题 */
function Step({ children }: { children: ReactNode }) {
  return (
    <h3
      style={{
        margin: '56px 0 20px',
        fontFamily: 'var(--font-heading)',
        fontSize: '18px',
        fontWeight: 600,
        color: 'var(--text-primary)',
      }}
    >
      {children}
    </h3>
  )
}

const outLinkStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  padding: '12px 24px',
  borderRadius: '24px',
  background: 'var(--text-primary)',
  color: 'var(--bg-primary)',
  fontSize: '15px',
  fontWeight: 500,
} as const

export default function Understanding() {
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    // 从首页的中间点进来，要回到页面顶上
    window.scrollTo({ top: 0, behavior: 'instant' })
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      style={{ minHeight: '100vh', position: 'relative' }}
    >
      {/* 顶部导航栏 */}
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: '16px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          transition: 'all 0.3s ease',
          background: scrolled ? 'rgba(243, 241, 237, 0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        }}
      >
        <button
          onClick={() => navigate('/')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '14px',
            color: 'var(--text-secondary)',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '8px 12px',
            borderRadius: '10px',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'var(--bg-secondary)'
            e.currentTarget.style.color = 'var(--text-primary)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'none'
            e.currentTarget.style.color = 'var(--text-secondary)'
          }}
        >
          <ArrowLeft size={18} strokeWidth={1.5} />
          返回首页
        </button>
        <span
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '15px',
            fontWeight: 600,
            color: 'var(--text-primary)',
            letterSpacing: '-0.3px',
          }}
        >
          RiverLin
        </span>
      </nav>

      <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 24px 96px' }}>
        {/* 问题 */}
        <header style={{ textAlign: 'center', padding: '128px 0 0' }}>
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              color: 'var(--text-muted)',
              letterSpacing: '1.5px',
              marginBottom: '16px',
            }}
          >
            我在研究的问题
          </p>
          <h1
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(30px, 5.2vw, 52px)',
              fontWeight: 700,
              letterSpacing: '-1px',
              lineHeight: 1.25,
              color: 'var(--text-primary)',
              marginBottom: '20px',
            }}
          >
            怎样才算<span style={{ whiteSpace: 'nowrap' }}>理解了一门学科？</span>
          </h1>
          <p
            style={{
              fontSize: 'clamp(16px, 2vw, 19px)',
              color: 'var(--text-secondary)',
              marginBottom: '56px',
            }}
          >
            理解的外在形式，是知识的组织方式。
            <Cite />
          </p>
          <MapInView
            map={UNDERSTANDING}
            caption="据吴金闪《概念地图学习与教学方法》第 2.1、2.2 节的正文整理，书中没有这张图。"
          />
          <p className="welcome-hint">指向图中任意一条连线，读出它说的那句话</p>
        </header>

        {/* 这一节的两段话取自首页 Hero 的原文，那边改了这里跟着改 */}
        <Section kicker="为什么重要" title="AI 时代，什么才值得学">
          <Lead>
            AI 能替我们做的事越来越多，那我们是不是可以不用再学了？恰恰相反——它对人提出了更高的要求。当答案随手可得，重要的不再是记住多少知识、背下多少套路，而是能不能看懂现象背后的规律，长出 AI 替代不了的理解与判断——这也是一切创新的起点。
          </Lead>
          <div style={{ height: '16px' }} />
          <Lead>
            于是真正的问题变成了：学一个领域，到底什么才值得学？值得死磕的，是那些能推导出一切的「知识生成器」——一个学科的大图景与思维方式，而不是随手可查、AI 更在行的事实套路。
          </Lead>
        </Section>

        <Section kicker="知识的组织方式" title="一门学科的知识，是怎么组织起来的">
          <div className="welcome-layers">
            <Lead>
              第一张图说，理解的外在形式是知识的组织方式。放到一门学科里，它分三层：越往下量越大、越琐碎；越往上越少，却能生成下面的大部分。
              <Cite />
              {' '}
              下面这张图画的是三层之间怎么连起来。
            </Lead>
            <LayerPyramid />
          </div>
          <div className="cmap-dense" style={{ marginTop: '32px' }}>
            <MapInView
              map={TEMPLATE}
              caption="据第 2.2、6.1、9.1 节整理，书中没有这张图。三层的分法和“生成”的说法来自这本书后来的版本，原图分四层，第四层是超出学科的一般性思维，这里不画。“解决要靠”是我的整理。"
            />
          </div>
          <p className="welcome-hint">指向任意一条连线，读出它说的那句话</p>
        </Section>

        <Section kicker="一个例子" title="《数据结构》这门课，画出来是什么样子">
          <Lead>
            下面用《数据结构》做例子。先照上一张图的样子，看这门课的知识怎么分三层、怎么连起来；再看一张真实的小图。书里的做法是一张大图加许多张小图，各回答一个小问题
            <Cite />
            ；整门课的图在最后的入口里。
          </Lead>

          <Step>这门课的三层：左边一列是三个层，右边是每层里的概念</Step>
          <div className="cmap-dense">
            <MapInView
              map={DS_ORG}
              caption="按上一张图的样子整理，概念地图应用里没有这张图。研究对象、三个基本问题和各自的方法取自这门课的大图景；基本概念之间的四条连接是线上大图的原命题；概念各举了几个，哪些算基本、哪些算导出，以及“先问、再问、最后问”和几处“生成”“导出”的连法，是我的整理。"
            />
          </div>
          <p className="welcome-hint">横着看是三个基本问题，竖着看是三层；指向任意一条连线，读出它说的那句话</p>

          <Step>一张真实的小图：挂在大图的“顺序表、链表”下面</Step>
          <div className="cmap-dense">
            <MapInView
              map={DS_SMALL}
              caption="内容和线上的原图一样，位置为了放进页面收窄过。黄底粗体是核心术语；红色虚线框是追问，留给你想的问题。"
            />
          </div>
          <p className="welcome-hint">指向任意一条连线，读出它说的那句话</p>

          <p style={{ marginTop: '48px', textAlign: 'center' }}>
            <a href={DS_FULL} target="_blank" rel="noopener noreferrer" style={outLinkStyle}>
              打开完整的课程体系：1 张大图，21 张小图
              <ExternalLink size={15} strokeWidth={1.5} />
            </a>
          </p>
        </Section>

        <Section kicker="怎么读这些图" title="一张概念地图由什么构成">
          <div className="welcome-parts">
            {PARTS.map((p) => (
              <div key={p.name} className="welcome-part">
                <Glyph kind={p.kind} />
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section kicker="工具" title="承载这套解法的工具">
          <Lead>
            概念地图应用是我为这套解法做的工具：围绕一个焦点问题画出概念和命题，一张大图下面可以挂许多张小图。《数据结构》的 22 张图就放在里面。
          </Lead>
          <p style={{ marginTop: '28px' }}>
            <a href={CMAP_APP} target="_blank" rel="noopener noreferrer" style={outLinkStyle}>
              打开概念地图应用
              <ArrowRight size={16} strokeWidth={1.5} />
            </a>
          </p>
        </Section>

        {/* 引用署名 */}
        <footer
          style={{
            marginTop: '96px',
            paddingTop: '24px',
            borderTop: '1px solid var(--border)',
            fontSize: '13px',
            lineHeight: 1.9,
            color: 'var(--text-muted)',
          }}
        >
          <p>
            <span style={{ color: 'var(--cmap-accent)' }}>1</span>{' '}
            受吴金闪《概念地图学习与教学方法》启发。概念地图由 Joseph Novak 提出。图下的说明是书中的章节。
          </p>
        </footer>
      </main>
    </motion.div>
  )
}

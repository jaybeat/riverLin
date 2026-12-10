import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Star, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import type { Project } from '../data/projects'

/*
 * 项目的封面卡片和横向滚动的卡片行。首页的「项目」「AI 实践项目」和课程页的「学生项目」共用。
 */

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.2, 0.8, 0.2, 1] as const,
    },
  },
}

/** 卡片封面：优先 cover → 首张 screenshot → 渐变占位 */
function CardCover({ project }: { project: Project }) {
  const img = project.cover || project.detail?.screenshots?.[0]?.src

  if (img) {
    return (
      <div
        style={{
          aspectRatio: '16 / 10',
          overflow: 'hidden',
          background: 'var(--bg-secondary)',
        }}
      >
        <img
          src={img}
          alt={project.title}
          loading="lazy"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
      </div>
    )
  }

  return (
    <div
      style={{
        aspectRatio: '16 / 10',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        textAlign: 'center',
        background:
          'linear-gradient(135deg, var(--bg-secondary) 0%, var(--border) 100%)',
      }}
    >
      <span
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '18px',
          fontWeight: 600,
          lineHeight: 1.3,
          color: 'var(--text-secondary)',
        }}
      >
        {project.title}
      </span>
    </div>
  )
}

/** 实践/学生项目图文卡片 */
export function ProjectCard({ project }: { project: Project }) {
  const navigate = useNavigate()
  const isInternal = Boolean(project.detail)
  const Arrow = isInternal ? ArrowUpRight : ExternalLink

  const handleClick = () => {
    if (isInternal) navigate(`/project/${project.id}`)
    else window.open(project.href, '_blank', 'noopener,noreferrer')
  }

  return (
    <motion.div
      variants={itemVariants}
      onClick={handleClick}
      style={{
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '14px',
        border: '1px solid var(--border)',
        background: 'var(--bg-primary)',
        boxShadow: 'var(--shadow)',
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'box-shadow 0.25s ease, transform 0.25s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = 'var(--shadow-hover)'
        e.currentTarget.style.transform = 'translateY(-3px)'
        const t = e.currentTarget.querySelector('h3') as HTMLElement | null
        if (t) t.style.color = 'var(--text-primary)'
        const a = e.currentTarget.querySelector('.card-arrow') as HTMLElement | null
        if (a) a.style.opacity = '1'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = 'var(--shadow)'
        e.currentTarget.style.transform = 'translateY(0)'
        const t = e.currentTarget.querySelector('h3') as HTMLElement | null
        if (t) t.style.color = 'var(--text-secondary)'
        const a = e.currentTarget.querySelector('.card-arrow') as HTMLElement | null
        if (a) a.style.opacity = '0'
      }}
    >
      <CardCover project={project} />

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          padding: '16px',
        }}
      >
        <h3
          style={{
            fontSize: '16px',
            fontWeight: 500,
            lineHeight: 1.4,
            color: 'var(--text-secondary)',
            transition: 'color 0.25s ease',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            minWidth: 0,
          }}
        >
          <span
            style={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {project.title}
          </span>
          {project.featured && (
            <Star
              size={12}
              strokeWidth={1.5}
              style={{ color: 'var(--text-muted)', flexShrink: 0 }}
            />
          )}
          {project.student && (
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '10px',
                lineHeight: 1.4,
                color: 'var(--text-muted)',
                border: '1px solid var(--border)',
                borderRadius: '10px',
                padding: '1px 7px',
                flexShrink: 0,
                whiteSpace: 'nowrap',
              }}
            >
              学生项目
            </span>
          )}
          <Arrow
            className="card-arrow"
            size={15}
            strokeWidth={1.5}
            style={{
              color: 'var(--text-muted)',
              flexShrink: 0,
              marginLeft: 'auto',
              opacity: 0,
              transition: 'opacity 0.25s ease',
            }}
          />
        </h3>

        <p
          style={{
            fontSize: '13px',
            lineHeight: 1.6,
            color: 'var(--text-muted)',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {project.description}
        </p>

        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            color: 'var(--text-muted)',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {project.tags.slice(0, 3).join(' · ')}
        </span>
      </div>
    </motion.div>
  )
}

/**
 * 主线项目的一行：左边封面，右边标题、它和「研究」的关系、简介、标签。首页「项目」一行一个。
 * 整行可点，去向和卡片一样：有介绍页的进介绍页，没有的打开站点。样子在 home.css 的 .home-project。
 */
export function ProjectRow({ project, id }: { project: Project; id?: string }) {
  const navigate = useNavigate()
  const isInternal = Boolean(project.detail)
  const Arrow = isInternal ? ArrowUpRight : ExternalLink

  const open = () => {
    if (isInternal) navigate(`/project/${project.id}`)
    else window.open(project.href, '_blank', 'noopener,noreferrer')
  }

  return (
    <article
      id={id}
      className="home-project"
      role="link"
      tabIndex={0}
      onClick={open}
      onKeyDown={(e) => {
        if (e.key === 'Enter') open()
      }}
    >
      <div className="home-project-cover">
        <CardCover project={project} />
      </div>
      <div className="home-project-body">
        <h3>
          {project.title}
          <Arrow className="home-project-arrow" size={15} strokeWidth={1.5} />
        </h3>
        {project.research && <p className="home-project-research">{project.research}</p>}
        <p className="home-project-desc">{project.description}</p>
        <span className="home-project-tags">{project.tags.slice(0, 3).join(' · ')}</span>
      </div>
    </article>
  )
}

/** 一个子栏：标题 + 横向滚动的项目卡片行（左右箭头点击滚动） */
export function ProjectScrollRow({
  title,
  items,
  sectionTitle = false,
}: {
  title: string
  items: Project[]
  /** 标题按首页区块标题（.home-title）的样子画，这一行自己就是一个区块时用 */
  sectionTitle?: boolean
}) {
  const rowRef = useRef<HTMLDivElement | null>(null)
  const [canLeft, setCanLeft] = useState(false)
  const [canRight, setCanRight] = useState(false)

  const update = () => {
    const el = rowRef.current
    if (!el) return
    setCanLeft(el.scrollLeft > 4)
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }

  useEffect(() => {
    update()
    const el = rowRef.current
    if (!el) return
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [items.length])

  const scroll = (dir: number) => {
    const el = rowRef.current
    if (!el) return
    el.scrollBy({ left: dir * Math.max(280, el.clientWidth * 0.8), behavior: 'smooth' })
  }

  if (items.length === 0) return null

  const arrowStyle = (enabled: boolean): React.CSSProperties => ({
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: sectionTitle ? '26px' : '32px',
    height: sectionTitle ? '26px' : '32px',
    borderRadius: '50%',
    border: '1px solid var(--border)',
    background: 'var(--bg-primary)',
    color: 'var(--text-secondary)',
    cursor: enabled ? 'pointer' : 'default',
    opacity: enabled ? 1 : 0.35,
    transition: 'all 0.2s ease',
  })

  return (
    <div style={{ marginTop: sectionTitle ? 0 : '36px' }}>
      <style>{`.hscroll::-webkit-scrollbar{height:0}`}</style>
      <div
        className={sectionTitle ? 'home-title' : undefined}
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
          marginBottom: sectionTitle ? '20px' : '16px',
        }}
      >
        <h3
          style={
            sectionTitle
              ? // 字号、字重、字距都跟外层的 .home-title 走
                { font: 'inherit', letterSpacing: 'inherit', display: 'flex', alignItems: 'baseline', gap: '8px' }
              : {
                  fontFamily: 'var(--font-heading)',
                  fontSize: '19px',
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: '8px',
                }
          }
        >
          {title}
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              letterSpacing: 0,
              color: 'var(--text-muted)',
              fontWeight: 400,
            }}
          >
            {items.length}
          </span>
        </h3>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            aria-label="向左滚动"
            onClick={() => scroll(-1)}
            disabled={!canLeft}
            style={arrowStyle(canLeft)}
          >
            <ChevronLeft size={16} strokeWidth={1.5} />
          </button>
          <button
            aria-label="向右滚动"
            onClick={() => scroll(1)}
            disabled={!canRight}
            style={arrowStyle(canRight)}
          >
            <ChevronRight size={16} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <motion.div
        ref={rowRef}
        className="hscroll"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        style={{
          display: 'flex',
          gap: '20px',
          overflowX: 'auto',
          scrollSnapType: 'x proximity',
          paddingBottom: '4px',
          scrollbarWidth: 'none',
        }}
      >
        {items.map((project) => (
          <div
            key={project.id}
            style={{
              flex: '0 0 clamp(240px, 72%, 280px)',
              scrollSnapAlign: 'start',
            }}
          >
            <ProjectCard project={project} />
          </div>
        ))}
      </motion.div>
    </div>
  )
}

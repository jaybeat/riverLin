import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, ChevronDown } from 'lucide-react'
import { projects } from '../data/projects'
import { courseSyllabus } from '../data/course'
import { ProjectScrollRow } from './ProjectCards'

/*
 * 课程页 /course：AI Agent 课程《与智能体共事》的介绍、设计理念、四单元大纲和学生项目。
 * 这些内容原来在首页的课程区，首页改成只围绕“知识的理解”之后搬到这里，内容不变。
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

/** 课程「设计理念」引子：一段克制的短文案，点出这门课教的是判断框架而非会过时的技巧 */
function CourseRationale() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5 }}
      style={{
        marginTop: '24px',
        padding: '18px 20px',
        borderRadius: '12px',
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border)',
      }}
    >
      <p
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '11px',
          color: 'var(--text-muted)',
          letterSpacing: '1px',
          textTransform: 'uppercase',
          marginBottom: '10px',
        }}
      >
        设计理念 · Why This Course
      </p>
      <p
        style={{
          fontSize: '14px',
          lineHeight: 1.8,
          color: 'var(--text-secondary)',
        }}
      >
        这门课不教那些过几个月就会过时的操作技巧，而是教一套{' '}
        <strong style={{ color: 'var(--text-primary)', fontWeight: 600 }}>从机制生长、不随工具过时的思维框架</strong>
        ：从看懂 Agent 的运作机制与边界起步，延伸到在真实任务中如何指挥它、何处该由你把关、如何把一件件事做成，最终长成「与智能体共事」的判断力。学生带走的不是几个用法，而是面对任何新 AI，都能先追问它的机制与边界、再驾驭它协作的能力。
      </p>
    </motion.div>
  )
}

/** 四单元进阶的「AI Agent 课程目录」，每节课可点击展开说明 */
function CourseSyllabus() {
  const [openKey, setOpenKey] = useState<string | null>(null)

  return (
    <motion.div
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      style={{ marginTop: '32px', display: 'flex', flexDirection: 'column', gap: '20px' }}
    >
      {courseSyllabus.map((layer) => (
        <motion.div key={layer.layer} variants={itemVariants}>
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              color: 'var(--text-muted)',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              marginBottom: '6px',
            }}
          >
            {layer.en}
          </p>
          <h4
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '16px',
              fontWeight: 600,
              color: 'var(--text-primary)',
              lineHeight: 1.35,
            }}
          >
            {layer.layer}
          </h4>
          <p
            style={{
              fontSize: '13px',
              lineHeight: 1.6,
              color: 'var(--text-muted)',
              margin: '4px 0 12px',
            }}
          >
            {layer.summary}
          </p>

          <div
            style={{
              borderTop: '1px solid var(--border)',
            }}
          >
            {layer.lessons.map((lesson) => {
              const key = lesson.code
              const isOpen = openKey === key
              return (
                <div key={key} style={{ borderBottom: '1px solid var(--border)' }}>
                  <button
                    onClick={() => setOpenKey(isOpen ? null : key)}
                    aria-expanded={isOpen}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      width: '100%',
                      padding: '11px 2px',
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '12px',
                        color: 'var(--text-muted)',
                        flexShrink: 0,
                      }}
                    >
                      {lesson.code}
                    </span>
                    <span
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '2px',
                        flex: 1,
                        minWidth: 0,
                      }}
                    >
                      <span
                        style={{
                          fontSize: '14px',
                          fontWeight: 500,
                          color: 'var(--text-secondary)',
                          lineHeight: 1.4,
                        }}
                      >
                        {lesson.title}
                      </span>
                      <span
                        style={{
                          fontSize: '12px',
                          color: 'var(--text-muted)',
                          lineHeight: 1.4,
                        }}
                      >
                        {lesson.subtitle}
                      </span>
                    </span>
                    <ChevronDown
                      size={15}
                      strokeWidth={1.5}
                      style={{
                        color: 'var(--text-muted)',
                        flexShrink: 0,
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.25s ease',
                      }}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div style={{ padding: '0 26px 14px' }}>
                          <p
                            style={{
                              fontSize: '13px',
                              lineHeight: 1.7,
                              color: 'var(--text-muted)',
                            }}
                          >
                            {lesson.desc}
                          </p>
                          <p
                            style={{
                              display: 'flex',
                              gap: '8px',
                              alignItems: 'baseline',
                              fontSize: '13px',
                              lineHeight: 1.6,
                              color: 'var(--text-secondary)',
                              marginTop: '8px',
                            }}
                          >
                            <span
                              style={{
                                fontFamily: 'var(--font-mono)',
                                fontSize: '11px',
                                color: 'var(--text-muted)',
                                letterSpacing: '1px',
                                flexShrink: 0,
                              }}
                            >
                              任务
                            </span>
                            {lesson.task}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </motion.div>
      ))}
    </motion.div>
  )
}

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

const strong = { color: 'var(--text-primary)', fontWeight: 600 } as const

export default function Course() {
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)
  const studentProjects = projects.filter((p) => p.student)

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

      <main style={{ maxWidth: '720px', margin: '0 auto', padding: '112px 24px 96px' }}>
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
          AI Agent Course Design
        </p>
        <h1
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(26px, 4.5vw, 34px)',
            fontWeight: 700,
            letterSpacing: '-0.5px',
            lineHeight: 1.15,
            color: 'var(--text-primary)',
          }}
        >
          AI Agent 课程《与智能体共事》
        </h1>
        <p
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '15px',
            fontStyle: 'italic',
            color: 'var(--text-muted)',
            letterSpacing: '0.3px',
            marginTop: '6px',
            marginBottom: '20px',
          }}
        >
          Working with Agents
        </p>

        <p style={{ fontSize: '15px', lineHeight: 1.75, color: 'var(--text-secondary)' }}>
          面向高中 / 大一学生的 AI 创新实践课（零基础可上手）。四单元进阶：<strong style={strong}>心智模型</strong> →{' '}
          <strong style={strong}>单任务循环</strong> → <strong style={strong}>多步多会话</strong> →{' '}
          <strong style={strong}>扩展与品味</strong>，学生的角色随之逐级晋升——从当模型、当考官，到当项目经理、当创造者。
        </p>

        <CourseRationale />

        <CourseSyllabus />

        <ProjectScrollRow title="学生项目" items={studentProjects} />
      </main>
    </motion.div>
  )
}

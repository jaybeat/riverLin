import { useEffect, useRef, useState } from 'react'
import { List } from 'lucide-react'
import { HOME_TOC } from '../data/homeSections'

/*
 * 首页的目录：两级。一眼看到首页的结构，点一下跳过去；滚动时标出当前所在的条目。
 * 同一份列表，两种样子（home.css 按宽度切换，断点 1280px）：
 *   够宽：固定在页面左侧的空白里、上下居中，一直可见。
 *   不够宽（手机、平板、半屏窗口）：左边放不下，改成右下角一个“目录”按钮，点开是一张面板；
 *   点一项跳过去并收起，点面板以外的地方或按 Esc 也收起。
 * 窄屏的页内导航就靠它，开头那行不放页内链接（那一行只放联系方式）。
 * 条目来自 data/homeSections.ts，和各区块用的是同一份。
 */

/** 所有条目的 id，按页面上从上到下的顺序 */
const IDS = HOME_TOC.flatMap((s) => [s.id, ...(s.children?.map((c) => c.id) ?? [])])

/** 标题滚到这条线（屏幕高度的三分之一处）以上，就算进了这一条 */
const LINE = 1 / 3

export default function HomeToc() {
  const [active, setActive] = useState('')
  // 窄屏上面板开没开；宽屏上目录一直可见，这个状态不起作用
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const line = window.innerHeight * LINE
      let current = ''
      for (const id of IDS) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      setActive(current)
    }
    // 滚动时每帧最多算一次
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div ref={root}>
      <button
        type="button"
        className="home-toc-btn"
        aria-expanded={open}
        aria-controls="home-toc"
        onClick={() => setOpen((o) => !o)}
      >
        <List size={14} strokeWidth={1.75} aria-hidden="true" />
        目录
      </button>
      <nav
        id="home-toc"
        className={`home-toc${open ? ' open' : ''}`}
        aria-label="首页目录"
        onClick={(e) => {
          // 点了哪一项就跳过去，面板收起
          if ((e.target as HTMLElement).closest('a')) setOpen(false)
        }}
      >
        <ul>
          {HOME_TOC.map((section) => {
            const inside = section.children?.some((c) => c.id === active) ?? false
            return (
              <li key={section.id}>
                <a href={`#${section.id}`} className={section.id === active || inside ? 'on' : undefined}>
                  {section.label}
                </a>
                {section.children && (
                  <ul>
                    {section.children.map((child) => (
                      <li key={child.id}>
                        <a href={`#${child.id}`} className={child.id === active ? 'on' : undefined}>
                          {child.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}

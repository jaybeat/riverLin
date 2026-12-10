import { useEffect, useState } from 'react'
import { HOME_TOC } from '../data/homeSections'

/*
 * 首页的侧边目录：两级，固定在页面左侧、上下居中。一眼看到首页的结构，点一下跳过去；
 * 滚动时标出当前所在的条目。只在够宽的屏幕上出现（home.css 里按宽度显示），
 * 窄屏和手机上不显示，那时用开头那行文内链接。
 * 条目来自 data/homeSections.ts，和各区块用的是同一份。
 */

/** 所有条目的 id，按页面上从上到下的顺序 */
const IDS = HOME_TOC.flatMap((s) => [s.id, ...(s.children?.map((c) => c.id) ?? [])])

/** 标题滚到这条线（屏幕高度的三分之一处）以上，就算进了这一条 */
const LINE = 1 / 3

export default function HomeToc() {
  const [active, setActive] = useState('')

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
    <nav className="home-toc" aria-label="首页目录">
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
  )
}

import { useEffect, useRef, useState, type ReactNode } from 'react'

/*
 * 小卡片：一个触发元素，下面弹出一张卡片。首页开头的“邮箱”（地址加复制按钮）和“公众号”（关注二维码）用它。
 * 两种触发元素：
 *   给了 href：是链接。鼠标移上去或键盘聚焦时出卡片，点击照常跳转。手机上没有悬停，点了直接跳转，不出卡片。
 *   没给 href：是按钮。鼠标移上去、键盘聚焦、点击（手机上点一下）都能打开。
 * 关闭：鼠标移出、焦点离开、按 Esc、点卡片以外的地方。卡片是触发元素那一层的子节点，鼠标移到卡片上不会关。
 * 位置：默认在下方；下方放不下而上方更宽裕时翻到上方；右边超出屏幕时往左挪。
 * 窄屏（600px 以下）不靠这里挪：手机浏览器会被超出的内容撑宽，量出来的屏幕宽度不可信，
 * 所以 home.css 在窄屏上让卡片贴着它所在那一行的左边排。样子在 home.css 的 .home-card。
 */
export default function HoverCard({
  label,
  href,
  className,
  children,
}: {
  /** 触发元素上的字 */
  label: ReactNode
  /** 给了就是链接（新标签页打开），不给就是按钮 */
  href?: string
  /** 触发元素的类名 */
  className?: string
  /** 卡片里的内容 */
  children: ReactNode
}) {
  const [open, setOpen] = useState(false)
  const wrap = useRef<HTMLSpanElement>(null)
  // 最近一次按下用的是什么：鼠标、手指，还是键盘（空）。鼠标点按钮时卡片已经因悬停打开了，不该被这次点击关掉
  const pointer = useRef('')

  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false)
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

  /** 卡片一出现就量一次，定它朝上还是朝下、要不要往左挪 */
  const place = (el: HTMLSpanElement | null) => {
    if (!el || !wrap.current) return
    const r = wrap.current.getBoundingClientRect()
    const below = window.innerHeight - r.bottom
    el.classList.toggle('up', el.offsetHeight > below && r.top > below)
    // 量卡片自己的位置，不按触发元素的位置推算：窄屏上卡片是贴着整行排的
    el.style.marginLeft = ''
    const over = el.getBoundingClientRect().right - (window.innerWidth - 12)
    if (over > 0) el.style.marginLeft = `${-over}px`
  }

  const trigger = href ? (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {label}
    </a>
  ) : (
    <button
      type="button"
      className={className}
      aria-expanded={open}
      onClick={() => setOpen((o) => (pointer.current === 'mouse' ? true : !o))}
    >
      {label}
    </button>
  )

  return (
    <span
      ref={wrap}
      className="home-card-wrap"
      onPointerDown={(e) => {
        pointer.current = e.pointerType
      }}
      onKeyDown={() => {
        pointer.current = ''
      }}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setOpen(true)
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') setOpen(false)
      }}
      onFocus={(e) => {
        // 只有键盘走到这里才打开；鼠标和手指点出来的焦点不算
        if (e.target.matches(':focus-visible')) setOpen(true)
      }}
      onBlur={(e) => {
        if (!wrap.current?.contains(e.relatedTarget as Node | null)) setOpen(false)
      }}
    >
      {trigger}
      {open && (
        <span ref={place} className="home-card">
          <span className="home-card-box">{children}</span>
        </span>
      )}
    </span>
  )
}

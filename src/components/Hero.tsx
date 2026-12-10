import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { WECHAT } from '../data/homeSections'
import HoverCard from './HoverCard'
import WechatQr from './WechatQr'

/*
 * 首页开头：我是谁、探索哪一件事，外加一行联系方式（我的经历、公众号、邮箱）。
 * 不占满一屏，后面紧接着“研究”。
 * 那一行只放联系方式，不放页内导航：页内导航是目录的事（HomeToc，窄屏上是右下角的按钮）。
 * 公众号：点击进合集文章；鼠标移上去出关注二维码（电脑上的读者要扫码才能关注）。
 * 邮箱：不用 mailto（很多人电脑上没配邮件程序），出一张卡片，里面是地址和复制按钮。
 */

const MAIL = 'jaybeatlin1028@163.com'

/** 按钮上的字：平时“复制”；复制成功“已复制”；浏览器不让写剪贴板时把地址选中，提示手动复制 */
const COPY_LABEL = { idle: '复制', done: '已复制', manual: '已选中，请手动复制' } as const

/** 邮箱卡片里的内容：地址（可以手动选中）和复制按钮 */
function MailCard() {
  const [state, setState] = useState<keyof typeof COPY_LABEL>('idle')
  const addr = useRef<HTMLSpanElement>(null)
  const timer = useRef(0)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async () => {
    let ok = true
    try {
      await navigator.clipboard.writeText(MAIL)
    } catch {
      // 浏览器不让写剪贴板（没授权、页面不在前台等）：把地址选中，让人手动复制，不能点了没反应
      ok = false
      if (addr.current) window.getSelection()?.selectAllChildren(addr.current)
    }
    setState(ok ? 'done' : 'manual')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setState('idle'), ok ? 2000 : 4000)
  }

  return (
    <span className="home-card-mail">
      <span ref={addr} className="home-card-addr">
        {MAIL}
      </span>
      <button type="button" onClick={copy} aria-live="polite">
        {COPY_LABEL[state]}
      </button>
    </span>
  )
}

export default function Hero() {
  return (
    <header id="hero" className="home-intro">
      <h1>林川杰</h1>
      <p className="home-en">RiverLin</p>
      <p className="home-roles">AI 产品经理 · 用系统科学研究学习</p>
      <p className="home-one">
        我探索一件事：AI 时代，人怎样真正理解一门学科，并据此做 AI 学习产品。
      </p>
      <nav className="home-links" aria-label="我的经历和联系方式">
        <Link to="/about">我的经历</Link>
        <HoverCard href={WECHAT.url} label="公众号">
          <WechatQr />
        </HoverCard>
        <HoverCard label="邮箱">
          <MailCard />
        </HoverCard>
      </nav>
    </header>
  )
}

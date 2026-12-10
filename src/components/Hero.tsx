import { Link } from 'react-router-dom'

/*
 * 首页开头：我是谁、探索哪一件事，外加一行链接（页内四个区块、我的经历、公众号、邮箱）。
 * 不占满一屏，后面紧接着“研究”。
 */

// 公众号没有固定的主页网址，链到那篇汇总各系列的合集文章
const WECHAT = 'https://mp.weixin.qq.com/s/ZZXw3tdWwNJGSr1pTD7HOA'
const MAIL = 'mailto:jaybeatlin1028@163.com'

export default function Hero() {
  return (
    <header id="hero" className="home-intro">
      <h1>林川杰</h1>
      <p className="home-en">RiverLin</p>
      <p className="home-roles">AI 产品经理 · 用系统科学研究学习</p>
      <p className="home-one">
        我探索一件事：AI 时代，人怎样真正理解一门学科，并据此做 AI 产品，帮人自己建立理解。
      </p>
      <nav className="home-links" aria-label="页内导航和外部链接">
        <a href="#research">研究</a>
        <a href="#projects">项目</a>
        <a href="#writings">文章</a>
        <a href="#practice">其他 AI 实践</a>
        <Link to="/about">我的经历</Link>
        <a href={WECHAT} target="_blank" rel="noopener noreferrer">
          公众号
        </a>
        <a href={MAIL}>Mail</a>
      </nav>
    </header>
  )
}

import { Link } from 'react-router-dom'
import { articles } from '../data/articles'

/*
 * 首页的“文章”：按类别分组，全部列出，不用切换。每条是标题加日期，下面一行描述，点进 /article/:id。
 */

const categoryOrder = ['学习原理与方法', '数学', '编程'] as const

const writingsByCategory = categoryOrder
  .map((category) => ({
    category,
    items: articles.filter((a) => a.category === category),
  }))
  .filter((group) => group.items.length > 0)

// 更多文章在公众号，链到那篇汇总各系列的合集文章
const WECHAT = 'https://mp.weixin.qq.com/s/ZZXw3tdWwNJGSr1pTD7HOA'

export default function Writings() {
  return (
    <section id="writings" className="home-section">
      <h2 className="home-title">文章</h2>
      {writingsByCategory.map((group) => (
        <div key={group.category}>
          <h3 className="home-group">{group.category}</h3>
          {group.items.map((article) => (
            <Link key={article.id} className="home-post" to={`/article/${article.id}`}>
              <div className="home-post-head">
                <h3>{article.title}</h3>
                <time>{article.date}</time>
              </div>
              <p>{article.description}</p>
            </Link>
          ))}
        </div>
      ))}
      <p className="home-more">
        <a className="link" href={WECHAT} target="_blank" rel="noopener noreferrer">
          在公众号查看更多 →
        </a>
      </p>
    </section>
  )
}

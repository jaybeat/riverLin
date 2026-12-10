import { Link } from 'react-router-dom'
import { WECHAT, WRITING_GROUPS } from '../data/homeSections'
import HoverCard from './HoverCard'
import WechatQr from './WechatQr'

/*
 * 首页的“文章”：按类别分组，全部列出，不用切换。每条是标题加日期，下面一行描述，点进 /article/:id。
 * 分组和每组的锚点在 data/homeSections.ts，侧边目录用的是同一份。
 * 末尾通向公众号的链接进的是合集文章；鼠标移上去出关注二维码（HoverCard），读完列表正是想关注的时候。
 */

export default function Writings() {
  return (
    <section id="writings" className="home-section">
      <h2 className="home-title">文章</h2>
      {WRITING_GROUPS.map((group) => (
        <div key={group.category} id={group.id} className="home-group-block">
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
        <HoverCard className="link" href={WECHAT.url} label="在公众号查看更多 →">
          <WechatQr />
        </HoverCard>
      </p>
    </section>
  )
}

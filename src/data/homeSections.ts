import { articles } from './articles'
import { projects } from './projects'

/*
 * 首页的结构：有哪些区块，区块里有哪些小标题。
 * 区块组件（Research、Projects、Writings）和侧边目录（HomeToc）都从这里取，标题和锚点不各写一份。
 */

/** 公众号「林小川说学习」。公众号没有固定的主页网址：url 是那篇汇总各系列的合集文章，qr 是关注用的二维码 */
export const WECHAT = {
  url: 'https://mp.weixin.qq.com/s/ZZXw3tdWwNJGSr1pTD7HOA',
  qr: '/images/wechat-qr.webp',
} as const

/** 「研究」的三块。title 是页面上的小标题，toc 是目录里用的短写法（不写就用 title） */
export const RESEARCH_PARTS = {
  why: { id: 'research-why', title: '为什么要理解，理解是什么', toc: '为什么要理解' },
  how: { id: 'research-how', title: '怎样真正理解一门学科', toc: '' },
  example: { id: 'research-example', title: '一个例子：《数据结构》', toc: '例子：《数据结构》' },
} as const

/** 「项目」的主线项目，一行一个。先后就是 projects 数组里的先后 */
export const CORE_PROJECTS = projects
  .filter((p) => p.core)
  .map((project) => ({ id: `project-${project.id}`, project }))

const categoryOrder = ['学习原理与方法', '数学', '编程'] as const

/** 「文章」按类别分的组，只留有文章的类别 */
export const WRITING_GROUPS = categoryOrder
  .map((category, i) => ({
    id: `writings-${i + 1}`,
    category,
    items: articles.filter((a) => a.category === category),
  }))
  .filter((group) => group.items.length > 0)

export type TocItem = { id: string; label: string; children?: { id: string; label: string }[] }

/** 侧边目录：两级。只有里面带小标题的区块才有第二级 */
export const HOME_TOC: TocItem[] = [
  {
    id: 'research',
    label: '研究',
    children: Object.values(RESEARCH_PARTS).map((p) => ({ id: p.id, label: p.toc || p.title })),
  },
  {
    id: 'projects',
    label: '项目',
    children: CORE_PROJECTS.map(({ id, project }) => ({ id, label: project.tocTitle ?? project.title })),
  },
  {
    id: 'writings',
    label: '文章',
    children: WRITING_GROUPS.map((g) => ({ id: g.id, label: g.category })),
  },
  { id: 'practice', label: '其他 AI 实践' },
]

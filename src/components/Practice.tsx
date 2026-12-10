import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import { ProjectScrollRow } from './ProjectCards'

/*
 * 首页的“其他 AI 实践”：主线项目以外的项目，排成一行横向滚动的卡片，
 * 重点项目（spotlight）在最前；点卡片进详情页。放在“文章”后面。
 * 学生项目和 AI Agent 课程在 /course，这里只留一行入口。
 */
export default function Practice() {
  const practice = projects.filter((p) => !p.core && !p.student)
  const practiceProjects = [
    ...practice.filter((p) => p.spotlight),
    ...practice.filter((p) => !p.spotlight),
  ]
  const studentCount = projects.filter((p) => p.student).length

  return (
    <section id="practice" className="home-section">
      <ProjectScrollRow title="其他 AI 实践" items={practiceProjects} sectionTitle />
      <p className="home-more">
        另有 AI Agent 课程《与智能体共事》和 {studentCount} 个学生项目：
        <Link className="link" to="/course">
          查看课程 →
        </Link>
      </p>
    </section>
  )
}

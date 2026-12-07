import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import { ProjectCard, ProjectScrollRow } from './ProjectCards'

/*
 * 首页的“项目”：
 * - 主线项目（core）：按“怎样构建对知识的理解”这套方法做的产品，卡片直接展示（宽屏三列）。
 * - AI 实践项目：其余的项目排成一行横向滚动的卡片，重点项目（spotlight）在最前；点卡片进详情页。
 * - 学生项目和 AI Agent 课程在 /course，这里只留一行入口。
 */
export default function Projects() {
  const coreProjects = projects.filter((p) => p.core)
  const practice = projects.filter((p) => !p.core && !p.student)
  const practiceProjects = [
    ...practice.filter((p) => p.spotlight),
    ...practice.filter((p) => !p.spotlight),
  ]
  const studentCount = projects.filter((p) => p.student).length

  return (
    <section id="projects" className="home-section">
      <h2 className="home-title">项目</h2>
      <p className="home-lead">
        按这套方法做的三个产品。下一步，把课程做成关卡地图加 AI 老师的学习产品。
      </p>
      <div className="home-cards">
        {coreProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <ProjectScrollRow title="AI 实践项目" items={practiceProjects} />
      <p className="home-more">
        另有 AI Agent 课程《与智能体共事》和 {studentCount} 个学生项目：
        <Link className="link" to="/course">
          查看课程 →
        </Link>
      </p>
    </section>
  )
}

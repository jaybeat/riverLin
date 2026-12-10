import { projects } from '../data/projects'
import { ProjectCard } from './ProjectCards'

/*
 * 首页的“项目”：主线项目（core），按“怎样理解一门学科”这套方法做的产品，卡片直接展示（宽屏三列）。
 * 系统分解图拆的是实物不是学科，引导语里说明它是同一套拆法用到实物系统上。
 * 其余的项目在“AI 实践项目”里（Practice.tsx），排在“文章”后面。
 */
export default function Projects() {
  const coreProjects = projects.filter((p) => p.core)

  return (
    <section id="projects" className="home-section">
      <h2 className="home-title">项目</h2>
      <p className="home-lead">
        按这套方法做的三个产品：一门课，一个画概念地图的工具，还有把同样的拆法用到实物系统上的系统分解图。下一步，把课程做成关卡地图加
        AI 老师的学习产品。
      </p>
      <div className="home-cards">
        {coreProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}

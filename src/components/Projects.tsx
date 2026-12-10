import { CORE_PROJECTS } from '../data/homeSections'
import { ProjectRow } from './ProjectCards'

/*
 * 首页的“项目”：主线项目（core），各把上面“研究”的一部分做深。一行一个：封面、标题、
 * 它给用的人带来什么（value）、简介。项目和研究的关系由区块开头那句交代，不逐行重复。不并排成一行卡片——并排看上去是三件平行的事。
 * 先后和每行的锚点在 data/homeSections.ts（先后取自 data/projects.ts 的数组顺序），侧边目录用的是同一份。
 * 其余的项目在“其他 AI 实践”里（Practice.tsx），排在“文章”后面。
 */
export default function Projects() {
  return (
    <section id="projects" className="home-section">
      <h2 className="home-title">项目</h2>
      <p className="home-lead">
        三个产品，各把研究的一部分做深。下一步，把课程做成关卡地图加 AI 老师的学习产品。
      </p>
      {CORE_PROJECTS.map(({ id, project }) => (
        <ProjectRow key={project.id} id={id} project={project} />
      ))}
    </section>
  )
}

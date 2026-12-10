import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Hero from './components/Hero'
import HomeToc from './components/HomeToc'
import Research from './components/Research'
import Projects from './components/Projects'
import Writings from './components/Writings'
import Practice from './components/Practice'
import Footer from './components/Footer'
import './home.css'

// 详情页按路由懒加载：把 react-markdown 等重依赖移出首页初始包
const ProjectDetail = lazy(() => import('./components/ProjectDetail'))
const ArticleDetail = lazy(() => import('./components/ArticleDetail'))
const About = lazy(() => import('./components/About'))
const Course = lazy(() => import('./components/Course'))

/*
 * /understanding 原来是本站抄的一份理解地图（应用，cmap.riverlin.me）理念页，现在内容只留在应用那边。
 * 旧地址上过线，可能被分享过，所以留着这条路由，打开就转到应用的理念页（#/welcome）。
 * 目标地址带 #，用前端跳转，本地和线上表现一样。
 */
const CMAP_WELCOME = 'https://cmap.riverlin.me/#/welcome'

function UnderstandingMoved() {
  useEffect(() => {
    window.location.replace(CMAP_WELCOME)
  }, [])
  return (
    <main className="home" style={{ paddingTop: '96px', textAlign: 'center' }}>
      <p style={{ fontSize: '15px', color: 'var(--text-secondary)' }}>
        这一页已经移到{' '}
        <a className="link" href={CMAP_WELCOME}>
          理解地图
        </a>
        ，正在跳转。
      </p>
    </main>
  )
}

function HomePage() {
  return (
    <motion.div
      key="home"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* 侧边目录在正文栏外面，只在宽屏上出现 */}
      <HomeToc />
      {/* 单栏连续阅读：身份、研究、项目、文章、AI 实践项目，页尾是引用署名 */}
      <main className="home">
        <Hero />
        <Research />
        <Projects />
        <Writings />
        <Practice />
        <Footer />
      </main>
    </motion.div>
  )
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={null}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<About />} />
          <Route path="/understanding" element={<UnderstandingMoved />} />
          <Route path="/course" element={<Course />} />
          <Route path="/project/:id" element={<ProjectDetail />} />
          <Route path="/article/:id" element={<ArticleDetail />} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  )
}

function App() {
  return (
    <div style={{ minHeight: '100vh' }}>
      <AnimatedRoutes />
    </div>
  )
}

export default function AppWithRouter() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  )
}

import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Hero from './components/Hero'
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
const Understanding = lazy(() => import('./components/Understanding'))
const Course = lazy(() => import('./components/Course'))

function HomePage() {
  return (
    <motion.div
      key="home"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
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
          <Route path="/understanding" element={<Understanding />} />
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

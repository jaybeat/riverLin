import { Link } from 'react-router-dom'

/*
 * 首页末尾的“关于”：三句简介、我的经历入口、引用署名、版权。
 * “研究”里标了 ¹ 的句子在这里署名。
 */
export default function Footer() {
  return (
    <footer id="about" className="home-section home-about">
      <h2 className="home-title">关于</h2>
      <p>
        林川杰（RiverLin），AI 产品经理，用系统科学研究学习。只探索一件事：人怎样构建对知识的理解，以及怎样据此做 AI 学习产品。在公众号「林小川说学习」写学习的底层原理，以及数学、编程这些学科的知识结构。{' '}
        <Link className="link" to="/about">
          我的经历 →
        </Link>
      </p>
      <div className="home-foot">
        <p>
          <span style={{ color: 'var(--cmap-accent)' }}>1</span>{' '}
          受吴金闪《概念地图学习与教学方法》启发。
        </p>
        <p>© {new Date().getFullYear()} RiverLin</p>
      </div>
    </footer>
  )
}

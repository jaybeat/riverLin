/*
 * 首页页尾：引用署名和版权。“研究”里标了 ¹ 的两句在这里署名，并点名是哪两个观点：
 * 只说“来源于这本书”的话，没标 ¹ 的那些（AI 这条线、对原话的改写）也会被读成书里的。
 */
export default function Footer() {
  return (
    <footer className="home-foot">
      <p>
        <span style={{ color: 'var(--cmap-accent)' }}>1</span>{' '}
        来源于吴金闪《概念地图学习与教学方法》：理解的外在形式是知识的组织方式；一门学科的知识分为学科大图景、学科概念、事实和程序三层。概念地图由
        Joseph Novak 提出。
      </p>
      <p>© {new Date().getFullYear()} RiverLin</p>
    </footer>
  )
}

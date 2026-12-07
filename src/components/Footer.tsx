/*
 * 首页页尾：引用署名和版权。“研究”里标了 ¹ 的句子在这里署名。
 */
export default function Footer() {
  return (
    <footer className="home-foot">
      <p>
        <span style={{ color: 'var(--cmap-accent)' }}>1</span>{' '}
        受吴金闪《概念地图学习与教学方法》启发。
      </p>
      <p>© {new Date().getFullYear()} RiverLin</p>
    </footer>
  )
}

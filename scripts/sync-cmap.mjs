/*
 * 把理解地图（应用，cmap.riverlin.me）理念页的图同步到本站：从 cmap 仓库原样复制，只在最前面加两行头注。
 *
 *   npm run sync:cmap            复制
 *   npm run sync:cmap -- --check 只比较，不写；有差别时退出码为 1
 *
 * cmap 仓库默认在本仓库旁边的 systematic_learning，换了位置用环境变量 CMAP_REPO 指过去。
 * 首页自己的图（src/cmap/home.ts）不在这里，它只属于本站。
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const repo = resolve(process.env.CMAP_REPO ?? join(root, '..', 'systematic_learning'))
const from = join(repo, 'web', 'src', 'pages', 'welcome')
const to = join(root, 'src', 'cmap')
const FILES = ['maps.ts', 'example.ts']
const check = process.argv.includes('--check')

if (!existsSync(from)) {
  console.error(`找不到 cmap 仓库的首页目录：${from}\n用环境变量 CMAP_REPO 指定 cmap 仓库的位置。`)
  process.exit(1)
}

const header = (name) =>
  `// 生成文件，勿手改：由 scripts/sync-cmap.mjs 从 cmap 仓库的 web/src/pages/welcome/${name} 原样复制。\n` +
  `// 要改图，去 cmap 仓库改，再跑 npm run sync:cmap。\n`

let stale = 0
for (const name of FILES) {
  const next = header(name) + readFileSync(join(from, name), 'utf8').replace(/\r\n/g, '\n')
  const target = join(to, name)
  const prev = existsSync(target) ? readFileSync(target, 'utf8').replace(/\r\n/g, '\n') : null
  if (prev === next) {
    console.log(`${name}：已是最新`)
  } else if (check) {
    console.log(`${name}：和 cmap 仓库不一致`)
    stale++
  } else {
    writeFileSync(target, next)
    console.log(`${name}：已更新`)
  }
}
process.exit(stale ? 1 : 0)

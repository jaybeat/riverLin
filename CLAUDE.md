# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

riverlin.me — a personal portfolio single-page app for an "AI PM & Agent Engineer". Content (projects and articles) is in Chinese. The site has a homepage plus per-project and per-article detail pages. There is no backend; everything is static and data-driven.

## Commands

```bash
npm run dev      # Vite dev server with HMR
npm run build    # tsc -b && vite build  — type errors FAIL the build
npm run lint     # eslint over the repo
npm run preview  # serve the production build locally
```

There is no test framework. After a content or component change, `npm run build` is the verification step (it both type-checks and bundles).

## Architecture

**Content is data-driven and is the main thing you edit.** The two files in `src/data/` are the single source of truth:

- `src/data/projects.ts` — `projects: Project[]` + `getProjectById()`
- `src/data/articles.ts` — `articles: Article[]` + `getArticleById()`

Adding a project or article means appending a typed object to the array. List rendering and routing pick it up automatically — you do **not** wire up new pages. Both files define their own TypeScript interfaces at the top; match them exactly.

**Routing** (`src/App.tsx`, react-router-dom v7): `/` → `HomePage` (Navbar + Hero + Projects + Writings + Footer), `/project/:id` → `ProjectDetail`, `/article/:id` → `ArticleDetail`. Page transitions use framer-motion `AnimatePresence`. The list components (`Projects.tsx`, `Writings.tsx`) map over the data arrays in order; **array order is display order (newest first)**.

**Naming:** the product is called 理解地图 (a map drawn for understanding a subject; no quotation marks in the name). 概念地图 stays as the name of the method — the maps are concept maps — so keep it in descriptions, tags and figure hints. The app's repo, domain (`cmap`) and the project `id: 'cmap'` are unchanged, and the app itself was renamed to 理解地图 on 2026-12-10. The app has two public pages: its root (`https://cmap.riverlin.me`) is the list of publicly listed subjects — the 项目 row and the detail page's 打开应用 button point there — and `#/welcome` is the rationale page, which the 研究 section's closing link and the old `/understanding` redirect point to. Present it as a set of subject maps a visitor reads without logging in, not as a drawing tool: the app is single-user, visitors cannot draw.

**The homepage 研究 section answers "人怎样才算真正理解一门学科" in three blocks** (`Research.tsx`): 为什么要理解、理解是什么 / 怎样真正理解一门学科 / 一个例子：《数据结构》. Each block is a question, one paragraph, and one concept map drawn by `src/cmap/`. The fuller narrative (a real small map, the four elements of a concept map) lives on the 概念地图 app's homepage (`https://cmap.riverlin.me/#/welcome`, repo `D:\code\systematic_learning`, `web/src/pages/Welcome.tsx`); the section links out to it, and the old `/understanding` route only redirects there. Do not re-copy that page's prose here — a copy was tried and went stale within a day. Keep each block's text to one or two sentences: only what the figure cannot say (the conclusion, the negation). Do not restate the figure's propositions — the owner cut the text down for exactly that reason. Block 2's wording is deliberate: the layers show up once the knowledge is connected ("联系起来之后……显出三层"), not "知识是分层的".

**Two widths on the homepage, nothing else:** body text 720px (`.home`), and every concept-map frame 880px (80px overhang each side from 900px viewport up, `home.css`). Do not shrink figures to the text column — block 3's figure has 48 boxes and becomes unreadable (~10px) at 720px. A figure whose canvas is narrow (block 1) keeps the 880px frame and centres the drawing inside it (`fit` on `Figure`, `.home-figure-fit`) instead of scaling up.

**Heading sizes step down:** name 44 → section title 22 (`.home-title`) → block / project title 18 → body 16.5. A section's one-line lead (`.home-lead`) uses body size and colour and exists only where the section has something to say (研究, 项目).

**TOC** (`HomeToc.tsx`): two levels, one list in two shapes, switched in `home.css` at 1280px. From 1280px up it is fixed in the left gutter (below that the gutter cannot hold it next to the 880px figures). Below 1280px it is a 目录 button in the bottom-right corner that opens the same list as a panel; picking an entry jumps and closes it. This is the only in-page navigation on narrow screens. **The link row in `Hero.tsx` holds contact entries only** (我的经历, 公众号, 邮箱) — the owner removed the in-page links from it and rejected keeping them for narrow screens: navigation belongs to the TOC, and extra links dilute the row's purpose. 公众号 and 邮箱 each use `HoverCard.tsx`: 公众号 stays a link to the collection article and shows the follow QR (`public/images/wechat-qr.webp`, via `WechatQr.tsx`) on hover or keyboard focus only — on phones a tap goes straight to the article, where WeChat has its own follow button; 邮箱 is a button (no `mailto:`) whose card shows the address with a copy button and opens on hover, focus or tap. The 公众号 URL and QR path live in `WECHAT` in `src/data/homeSections.ts`. Its entries, the 研究 block titles and anchors, and the 文章 category groups all come from `src/data/homeSections.ts` — add or rename a block or a category there, not in the components. The 项目 entries come from the `core` projects (`CORE_PROJECTS`), labelled by `tocTitle ?? title`.

**No hints under figures.** The owner removed the "指向任意一条连线……" lines as useless. Anything a reader needs in order to read a figure goes into the block's paragraph (block 3's "竖着看是三层，横着看是三个基本问题") or the section lead ("每步一张概念地图"). The one exception is "左右滑动看整张图", rendered only under the `wide` figures and shown only at ≤600px.

**Attribution:** figures carry no source note. The two claims that come from 吴金闪《概念地图学习与教学方法》 are marked ¹ in the block text (`<Cite />`) and named in `Footer.tsx` ("来源于…：" followed by the two ideas). Mark ¹ only on sentences that are the book's — unmarked ones (the AI line, the 《数据结构》 example, rewordings) are the owner's, so a stray ¹ puts words in the author's mouth. Page-level detail (page numbers, which proposition is a rewording) lives in the comments of `src/cmap/home.ts`, `maps.ts`, `example.ts`.

**Where the figures come from:**

- `src/cmap/maps.ts` and `src/cmap/example.ts` are **generated** — verbatim copies of the app's `web/src/pages/welcome/maps.ts` and `example.ts` (they hold `TEMPLATE` and `DS_ORG`, the figures of blocks 2 and 3). Never edit them by hand: change the figure in the app repo, then run `npm run sync:cmap` (`scripts/sync-cmap.mjs`; `-- --check` only compares; `CMAP_REPO` overrides the app repo's location).
- The figure of block 1 (`WHY_UNDERSTAND` in `src/cmap/home.ts`) belongs to this site only and is edited here. One coordinate set serves phone and desktop; it is laid out for the enlarged phone font (`k.narrow`), so after moving a box check it at 375px. It deliberately has no 概念地图 node: that node did not answer the figure's focus question and cost an extra row and column (the tool is introduced under 项目 instead). It differs from the app's `UNDERSTANDING` on purpose: the app's figure stays faithful to the book, the homepage's adds the owner's own "why it matters in the AI era" line.
- Block 2 also shows a small three-layer pyramid beside its paragraph (`src/cmap/LayerPyramid.tsx`): it says which three layers there are, and the concept map below says how they connect. It is hand-ported from `LayerPyramid` in the app's `Welcome.tsx` (a component, so the sync script cannot copy it); the layer names come from the synced `LAYERS`, the three side labels are copied by hand.
- `src/cmap/draw.ts`, `PropMap.tsx`, `BoxView.tsx`, `LayerPyramid.tsx`, `sheet.ts`, `arrow.ts`, `cmap.css` were ported from the app by hand and are not synced. `PropMap.tsx` has one local addition: when several highlighted (`core`) propositions chain end to end, the sentence under the figure reads them as one.

**Articles render Markdown.** An article's `content` field is a Markdown string. `ArticleDetail.tsx` renders it with `react-markdown` + `remark-gfm`. Element styling is **not** in CSS — it lives in the `markdownComponents` map inside `ArticleDetail.tsx` (inline styles per `h2`/`p`/`img`/etc.). Adjust rendering there.

**Projects with detail pages.** A project gets a detail page when it has a `detail` object (`ProjectDetailData`): its card then goes to `/project/:id` instead of opening `href` (`featured: true` only adds the star). This also applies to the `core: true` 主线 projects (`cmap`, `layers`). On the homepage the `core` projects are not cards: 项目 shows one row each (`ProjectRow` in `ProjectCards.tsx` — cover left, text right), in array order, because each deepens one part of 研究 and three cards side by side read as three parallel things. Two fields exist for that row: `value` (one sentence on what the user gets — what they can see clearly or figure out — shown under the title; write it from the result side, not as the project's relation to 研究, which the section's lead already states, and do not promise outcomes the product cannot deliver) and `tocTitle` (short name for the side TOC). `href` may be an external URL (GitHub) or an internal route; `appUrl` points to the live product (external, opened in a new tab, or an internal path like `/fragments`) and is enough on its own to show the bottom "打开应用" button. For content that fits none of the fixed blocks, use `detail.sections` — generic "title + caption + items" blocks rendered in array order after 功能概述, as `cards` or `rows`.

## Conventions

- **Styling uses design tokens, not a CSS framework.** Components use inline `style={{}}` objects that reference CSS custom properties defined in `src/index.css` `:root` — `--bg-primary/secondary`, `--text-primary/secondary/muted`, `--border`, `--shadow`/`--shadow-hover`, and the font stacks `--font-sans/heading/mono`. Reuse these tokens; do not hardcode colors or introduce CSS modules / Tailwind.
- **Article `content` is a JS template literal.** A raw backtick inside it terminates the string and breaks the build — escape as `` \` `` or avoid inline code. Watch for `${` as well.
- **WeChat (公众号) article images** are referenced directly by their `mmbiz.qpic.cn` URLs. These have Referer-based hotlink protection (防盗链) and may intermittently break when loaded from this domain; this trade-off is accepted rather than mirroring images locally.

## Workflow: importing a WeChat (公众号) article → Markdown → site

The recurring task is turning the owner's published 公众号 articles into entries in `src/data/articles.ts`.

1. **Get the Markdown.** `WebFetch` on a `mp.weixin.qq.com/s/...` URL usually fails — WeChat returns an "环境异常 / 去验证" anti-bot page to server-side fetches. So the user supplies the body: exported via an online converter (e.g. Quaily wx-to-markdown) or a browser extension, or pasted as text/`.md`.
2. **Clean the export.** Typical artifacts to fix: a duplicated intro (the export sometimes captures two drafts), `* * *` → `---`, `-   • ` list markers → `- `, and `#imgIndex=N` fragments stripped from image URLs. Normalize headings to `##`/`###`.
3. **Reconstruct lost math.** Exports drop LaTeX/formula content, leaving empty `（）` and dangling fragments like `即 ；`. Fill in the standard textbook formulas inline (the preserved `mmbiz` images carry the authoritative version and back you up). Flag any guessed example values to the user for verification.
4. **Add the entry.** Define `const fooContent = \`...markdown...\`` then prepend a new `Article` object to the array (newest first). Keep images as `![](https://mmbiz.qpic.cn/...)`. Remember the template-literal backtick caveat above.
5. **Metadata the user must provide:** `originalUrl` (the 公众号 link), the publish `date` (`YYYY.MM.DD`), and `readNum`/`likeNum`/`shareNum` (from the 公众号 backend — not scrapeable). Draft `title`/`album`/`tags`/`description` from the content and let them adjust.
6. **Verify** with `npm run build`.

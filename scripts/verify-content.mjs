#!/usr/bin/env node
/**
 * 内容数据校验（常驻脚本）
 *
 * 把内容审查结论固化为自动化检查，防止新增内容回归同类问题：
 *  1. 每个章节 slug 都有对应 md 文件
 *  2. deps 引用的 slug 都存在
 *  3. checklists / quizzes 无孤立条目，且每章都有（清单 3 条、测验 2 题）
 *  4. 测验 answer 下标合法，并统计正确项分布（防止全部集中在同一选项）
 *  5. 标签频次与每章标签数（0 个 / 超过 4 个 / 章内重复视为问题）
 *  6. 每个模块的 misconceptions 恰好 5 条
 *
 * 用法：node scripts/verify-content.mjs [--out report.txt]
 * 退出码：存在 error 级问题为 1，仅 warning 为 0（可用于 CI 门禁）。
 */
import { readdirSync, existsSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const docsDir = join(root, 'docs')

const { chapters } = await import('../docs/.vitepress/data/chapters.ts')
const { checklists } = await import('../docs/.vitepress/data/checklists.ts')
const { quizzes } = await import('../docs/.vitepress/data/quizzes.ts')
const { modules } = await import('../docs/.vitepress/data/modules.ts')
const { misconceptions } = await import('../docs/.vitepress/data/misconceptions.ts')

const lines = []
const errors = []
const warnings = []
const say = (s = '') => lines.push(s)
const err = (s) => { errors.push(s); say('  [ERROR] ' + s) }
const warn = (s) => { warnings.push(s); say('  [WARN]  ' + s) }

/* ---------- 收集站点内全部 md slug ---------- */
const mdSlugs = new Set()
;(function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.vitepress' || entry.name === 'node_modules') continue
    const p = join(dir, entry.name)
    if (entry.isDirectory()) walk(p)
    else if (entry.name.endsWith('.md')) {
      const slug = p.slice(docsDir.length + 1).replace(/\.md$/, '').replace(/\/index$/, '')
      mdSlugs.add(slug.replace(/\\/g, '/'))
    }
  }
})(docsDir)

/* ---------- 1/2. 章节 md 与 deps ---------- */
say('== 章节 md 与依赖 ==')
say(`章节总数: ${chapters.length}，模块数: ${modules.length}`)
for (const c of chapters) {
  if (!mdSlugs.has(c.slug)) err(`章节缺少 md: ${c.slug}`)
}
const slugSet = new Set(chapters.map((c) => c.slug))
for (const c of chapters) {
  for (const dep of c.deps ?? []) {
    if (!slugSet.has(dep)) err(`${c.slug} deps 引用不存在的章节: ${dep}`)
  }
}
// 模块目录下未被 chapters 收录的 md（排除 index 模块首页）
const moduleDirs = new Set(modules.map((m) => m.dir.replace(/\//g, '')))
for (const slug of mdSlugs) {
  const top = slug.split('/')[0]
  if (moduleDirs.has(top) && !slugSet.has(slug)) {
    if (slug === `${top}/index`) continue // 模块首页 index.md，属正常页面
    warn(`模块目录下存在未收录的 md: ${slug}`)
  }
}
if (!errors.some((e) => e.includes('md') || e.includes('deps'))) say('  md / deps 检查通过')

/* ---------- 3. 清单与测验 ---------- */
say('\n== 自查清单 / 测验 ==')
const ckBySlug = new Map(checklists.map((c) => [c.slug, c]))
const qzBySlug = new Map(quizzes.map((q) => [q.slug, q]))
for (const c of checklists) if (!slugSet.has(c.slug)) err(`checklist 孤立（不在 chapters）: ${c.slug}`)
for (const q of quizzes) if (!slugSet.has(q.slug)) err(`quiz 孤立（不在 chapters）: ${q.slug}`)
let missingCk = 0
let missingQz = 0
for (const c of chapters) {
  const ck = ckBySlug.get(c.slug)
  const qz = qzBySlug.get(c.slug)
  if (!ck) { err(`章节缺 checklist: ${c.slug}`); missingCk++ }
  else if (ck.items.length !== 3) warn(`${c.slug} 清单项为 ${ck.items.length}（约定 3）`)
  if (!qz) { err(`章节缺 quiz: ${c.slug}`); missingQz++ }
  else if (qz.questions.length !== 2) warn(`${c.slug} 测验题为 ${qz.questions.length}（约定 2）`)
}
if (!missingCk && !missingQz) say('  每章均具备清单与测验')

/* ---------- 4. 测验 answer 校验与分布 ---------- */
say('\n== 测验正确项分布 ==')
const dist = {}
let totalQ = 0
for (const q of quizzes) {
  for (const question of q.questions) {
    totalQ++
    const a = question.answer
    if (a < 0 || a >= question.options.length) {
      err(`${q.slug} answer 下标越界: ${a}（共 ${question.options.length} 个选项）`)
      continue
    }
    dist[a] = (dist[a] || 0) + 1
  }
}
const totalAns = Object.values(dist).reduce((s, n) => s + n, 0)
for (const [k, v] of Object.entries(dist)) {
  const pct = Math.round((v / totalAns) * 100)
  say(`  选项[${k}]: ${v} 题 (${pct}%)`)
  if (pct > 50) warn(`正确项过度集中在选项[${k}]，测验可被盲猜`)
}
say(`  题目总数: ${totalQ}`)

/* ---------- 5. 标签 ---------- */
say('\n== 标签 ==')
const tagCount = new Map()
for (const c of chapters) {
  const tags = c.tags ?? []
  if (tags.length === 0) warn(`${c.slug} 无标签`)
  if (tags.length > 4) warn(`${c.slug} 标签数 ${tags.length} 超过 4`)
  if (new Set(tags).size !== tags.length) warn(`${c.slug} 存在重复标签`)
  for (const t of tags) tagCount.set(t, (tagCount.get(t) || 0) + 1)
}
say(`  不同标签数: ${tagCount.size}`)
const sorted = [...tagCount.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
say('  频次明细:')
for (const [t, n] of sorted) say(`    ${t}: ${n}`)

/* ---------- 6. 误区 ---------- */
say('\n== 模块误区 ==')
for (const m of modules) {
  const n = (misconceptions[m.id] ?? []).length
  if (n !== 5) warn(`模块 ${m.id} 误区为 ${n} 条（约定 5）`)
  else say(`  ${m.id}: 5`)
}

/* ---------- 汇总 ---------- */
say(`\n== 汇总 ==`)
say(`errors: ${errors.length}, warnings: ${warnings.length}`)

const outFlag = process.argv.indexOf('--out')
const report = lines.join('\n') + '\n'
if (outFlag > -1 && process.argv[outFlag + 1]) {
  writeFileSync(process.argv[outFlag + 1], report, 'utf8')
  console.log(`report written`)
}
console.log(report)
process.exit(errors.length ? 1 : 0)

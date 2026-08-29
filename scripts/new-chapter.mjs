#!/usr/bin/env node
/**
 * 章节脚手架生成脚本
 *
 * 用法：
 *   node scripts/new-chapter.mjs <moduleId> <slug> [标题]
 *   npm run new prompting few-shot 少样本示例
 *
 * 作用：
 *   1. 在 docs/<moduleId>/<slug>.md 生成含统一结构的骨架
 *   2. 在 docs/.vitepress/data/chapters.ts 对应模块末尾追加元数据条目
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const docsDir = path.join(root, 'docs')
const dataFile = path.join(docsDir, '.vitepress', 'data', 'chapters.ts')

const [moduleId, slugName, ...titleParts] = process.argv.slice(2)

if (!moduleId || !slugName) {
  console.error('用法：npm run new <moduleId> <slug> [标题]')
  console.error('示例：npm run new prompting few-shot 少样本示例')
  process.exit(1)
}

const title = titleParts.join(' ') || slugName
const mdPath = path.join(docsDir, moduleId, `${slugName}.md`)
const today = new Date().toISOString().slice(0, 10)

/* ---------------------------- 1. 生成 Markdown ---------------------------- */

if (fs.existsSync(mdPath)) {
  console.warn(`! 已存在，跳过创建：${path.relative(root, mdPath)}`)
} else {
  const content = `---
title: ${title}
description: TODO：一句话描述本章内容。
---

# ${title}

<ChapterMeta slug="${moduleId}/${slugName}" />

## 学习目标

读完这一章，你应该能够：

- TODO

## 核心概念

TODO

## 实操步骤

TODO

## 反例与坑

TODO

## 检查清单

- [ ] TODO

## 小结

TODO
`
  fs.mkdirSync(path.dirname(mdPath), { recursive: true })
  fs.writeFileSync(mdPath, content, 'utf-8')
  console.log(`+ 已创建 ${path.relative(root, mdPath)}`)
}

/* ------------------------- 2. 同步 chapters.ts ------------------------- */

const source = fs.readFileSync(dataFile, 'utf-8')

if (source.includes(`slug: '${moduleId}/${slugName}'`)) {
  console.log('= chapters.ts 已包含该章节，跳过同步')
  process.exit(0)
}

// 找到该模块的最后一个条目块的结束位置（形如 "  },\n"）
const entries = [...source.matchAll(new RegExp(`^  \\{\\n    slug: '${moduleId}/`, 'gm'))]
const lastEntry = entries[entries.length - 1]

if (!lastEntry) {
  console.warn(
    `! 未在 chapters.ts 中找到模块 "${moduleId}" 的现有章节，请手动添加以下条目：\n`
  )
  console.log(buildEntry(1))
  process.exit(0)
}

const blockStart = lastEntry.index
const blockEndRel = source.slice(blockStart).indexOf('\n  },\n')
if (blockEndRel === -1) {
  console.warn('! 解析 chapters.ts 失败，请手动添加条目：\n')
  console.log(buildEntry(1))
  process.exit(0)
}

const block = source.slice(blockStart, blockStart + blockEndRel)
const orderMatch = block.match(/order:\s*(\d+)/)
const nextOrder = orderMatch ? Number(orderMatch[1]) + 1 : 1

const insertAt = blockStart + blockEndRel + '\n  },\n'.length
const updated =
  source.slice(0, insertAt) + buildEntry(nextOrder) + source.slice(insertAt)

fs.writeFileSync(dataFile, updated, 'utf-8')
console.log(
  `+ 已在 chapters.ts 的 "${moduleId}" 模块追加条目（order: ${nextOrder}）`
)
console.log('  记得补充 summary / tags，并把 status 改为 published')

function buildEntry(order) {
  return `
  {
    slug: '${moduleId}/${slugName}',
    moduleId: '${moduleId}',
    order: ${order},
    title: '${title}',
    summary: 'TODO：一句话定位。',
    difficulty: 2,
    duration: 20,
    status: 'draft',
    updatedAt: '${today}',
    tags: [],
  },`
}

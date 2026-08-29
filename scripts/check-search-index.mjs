#!/usr/bin/env node
/**
 * 构建后搜索索引检查（build:search 入口）。
 *
 * 职责：
 *  1. 执行 Pagefind 生成 dist/pagefind 索引（pagefind 二进制在安装期下载，
 *     个别环境可能失败——失败不视为致命，但要给出醒目告警）。
 *  2. 检查索引产物是否真实存在。
 *
 * 始终 exit 0，不阻塞部署构建；但索引缺失时会打印醒目告警，
 * 提示站内搜索不可用及排查方向。
 */
import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'docs', '.vitepress', 'dist')
const entry = join(dist, 'pagefind', 'pagefind-entry.json')

console.log('[search] running pagefind ...')
const result = spawnSync('npx pagefind --site docs/.vitepress/dist --force-language zh-cn', {
  shell: true, // Windows 下 npx 是 .cmd，必须走 shell
  cwd: root,
  stdio: 'inherit',
})

if (result.error) {
  console.warn(`[search] pagefind 进程启动失败: ${result.error.message}`)
} else if (result.status !== 0) {
  console.warn(`[search] pagefind 退出码非 0（${result.status}），索引可能未生成`)
}

if (existsSync(entry)) {
  console.log('[search] OK: pagefind 索引已生成（docs/.vitepress/dist/pagefind）')
} else {
  console.warn('')
  console.warn('┌──────────────────────────────────────────────────────────────┐')
  console.warn('│  ⚠  搜索索引缺失：dist/pagefind 未生成，站内搜索将不可用！      │')
  console.warn('│                                                              │')
  console.warn('│  常见原因：pagefind 原生二进制安装失败（离线 / 代理环境）。      │')
  console.warn('│  排查：删除 node_modules/pagefind 后重装，或手动执行            │')
  console.warn('│        npx pagefind --site docs/.vitepress/dist               │')
  console.warn('│  本次构建产物仍可部署，仅搜索功能受影响。                       │')
  console.warn('└──────────────────────────────────────────────────────────────┘')
  console.warn('')
}

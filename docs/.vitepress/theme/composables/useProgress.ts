import { computed, ref } from 'vue'
import { chapters } from '../../data/chapters'

/**
 * 轻量阅读进度：基于 localStorage，无后端依赖。
 * 未来接入用户系统时，只需把 load / persist 换成服务端 API，组件无需改动。
 */

const STORAGE_KEY = 'aicoding:read-chapters:v1'
const total = chapters.length

const readMap = ref<Record<string, boolean>>({})
let loaded = false

function load() {
  if (loaded || typeof window === 'undefined') return
  loaded = true
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    readMap.value = raw ? JSON.parse(raw) || {} : {}
  } catch {
    readMap.value = {}
  }
}

function persist() {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(readMap.value))
  } catch {
    /* 隐私模式下写入失败时静默降级 */
  }
}

// 客户端 bundle 加载时立即读取
if (!import.meta.env.SSR) {
  load()
}

export function useProgress() {
  const readCount = computed(
    () => Object.values(readMap.value).filter(Boolean).length
  )
  const percent = computed(() =>
    total === 0 ? 0 : Math.round((readCount.value / total) * 100)
  )

  function isRead(slug: string) {
    return !!readMap.value[slug]
  }

  function toggle(slug: string) {
    if (readMap.value[slug]) delete readMap.value[slug]
    else readMap.value[slug] = true
    persist()
  }

  function reset() {
    readMap.value = {}
    persist()
  }

  return { readMap, readCount, total, percent, isRead, toggle, reset }
}

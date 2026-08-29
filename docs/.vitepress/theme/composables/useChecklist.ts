import { computed, ref } from 'vue'

/**
 * 章节自查清单的打卡状态（localStorage）
 * 键格式：`${slug}#${index}`，未来可整体替换为服务端进度 API
 */

const STORAGE_KEY = 'aicoding:checklist:v1'

const checked = ref<Record<string, boolean>>({})
let loaded = false

function load() {
  if (loaded || typeof window === 'undefined') return
  loaded = true
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    checked.value = raw ? JSON.parse(raw) || {} : {}
  } catch {
    checked.value = {}
  }
}

function persist() {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checked.value))
  } catch {
    /* 隐私模式下静默降级 */
  }
}

if (!import.meta.env.SSR) load()

function key(slug: string, index: number) {
  return `${slug}#${index}`
}

export function useChecklist() {
  function isChecked(slug: string, index: number) {
    return !!checked.value[key(slug, index)]
  }

  function toggle(slug: string, index: number) {
    const k = key(slug, index)
    if (checked.value[k]) delete checked.value[k]
    else checked.value[k] = true
    persist()
  }

  function doneCount(slug: string) {
    return Object.keys(checked.value).filter((k) => k.startsWith(`${slug}#`)).length
  }

  const totalDone = computed(() => Object.keys(checked.value).length)

  function reset(slug?: string) {
    if (!slug) {
      checked.value = {}
    } else {
      Object.keys(checked.value)
        .filter((k) => k.startsWith(`${slug}#`))
        .forEach((k) => delete checked.value[k])
    }
    persist()
  }

  return { isChecked, toggle, doneCount, totalDone, reset }
}

export { STORAGE_KEY as CHECKLIST_STORAGE_KEY }

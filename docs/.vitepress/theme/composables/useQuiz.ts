import { computed, ref } from 'vue'

/**
 * 章节测验结果（localStorage）
 * 结构：{ [slug]: { correct: number, total: number, finishedAt: string } }
 */

const STORAGE_KEY = 'aicoding:quiz:v1'

export interface QuizResult {
  correct: number
  total: number
  finishedAt: string
  answers?: Record<number, number>
}

const results = ref<Record<string, QuizResult>>({})
let loaded = false

function load() {
  if (loaded || typeof window === 'undefined') return
  loaded = true
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    results.value = raw ? JSON.parse(raw) || {} : {}
  } catch {
    results.value = {}
  }
}

function persist() {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(results.value))
  } catch {
    /* 隐私模式下静默降级 */
  }
}

if (!import.meta.env.SSR) load()

export function useQuiz() {
  const resultOf = (slug: string) => results.value[slug]

  function saveResult(
    slug: string,
    correct: number,
    total: number,
    answers?: Record<number, number>
  ) {
    results.value[slug] = {
      correct,
      total,
      finishedAt: new Date().toISOString().slice(0, 10),
      ...(answers ? { answers } : {}),
    }
    persist()
  }

  function clearResult(slug: string) {
    delete results.value[slug]
    persist()
  }

  const finishedCount = computed(() => Object.keys(results.value).length)

  const averageScore = computed(() => {
    const list = Object.values(results.value).filter((r) => r.total > 0)
    if (!list.length) return 0
    const sum = list.reduce((acc, r) => acc + (r.correct / r.total) * 100, 0)
    return Math.round(sum / list.length)
  })

  function reset() {
    results.value = {}
    persist()
  }

  return { results, resultOf, saveResult, clearResult, finishedCount, averageScore, reset }
}

export { STORAGE_KEY as QUIZ_STORAGE_KEY }

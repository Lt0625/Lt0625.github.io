<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vitepress'
import ModuleIcon from './ModuleIcon.vue'
import { moduleMap } from '../../data/modules'

interface Hit {
  title: string
  url: string
  excerpt: string
  module: string
}

const router = useRouter()
const open = ref(false)
const query = ref('')
const hits = ref<Hit[]>([])
const loading = ref(false)
const active = ref(0)
const error = ref('')
const inputEl = ref<HTMLInputElement | null>(null)
const listEl = ref<HTMLUListElement | null>(null)

let pagefind: any = null
let timer: ReturnType<typeof setTimeout> | undefined

const hasQuery = computed(() => query.value.trim().length > 0)

function indexBase(): string {
  return import.meta.env.BASE_URL || '/'
}

async function loadPagefind() {
  if (pagefind) return pagefind
  try {
    const mod: any = await import(
      /* @vite-ignore */ `${indexBase()}pagefind/pagefind.js`
    )
    pagefind = mod
    return pagefind
  } catch {
    error.value = '索引未生成，请先执行 npm run build 生成 Pagefind 索引'
    return null
  }
}

async function runSearch() {
  const q = query.value.trim()
  if (!q) {
    hits.value = []
    return
  }
  const pf = await loadPagefind()
  if (!pf) return
  loading.value = true
  error.value = ''
  try {
    const res = await pf.search(q)
    const raw = res.results.slice(0, 12)
    const data = await Promise.all(raw.map((r: any) => r.data()))
    hits.value = data.map((d: any) => ({
      title: d.meta?.title || d.url,
      url: d.url,
      excerpt: d.excerpt || '',
      module: moduleFromUrl(d.url),
    }))
    active.value = 0
  } catch {
    error.value = '搜索失败，请重试'
    hits.value = []
  } finally {
    loading.value = false
  }
}

function moduleFromUrl(url: string): string {
  const seg = (url || '').replace(/^\//, '').split('/')[0]
  return moduleMap[seg]?.title || '速查区'
}

function onInput() {
  clearTimeout(timer)
  timer = setTimeout(runSearch, 160)
}

function openDialog() {
  open.value = true
  document.documentElement.classList.add('search-open')
  nextTick(() => inputEl.value?.focus())
  if (hasQuery.value) runSearch()
}

function closeDialog() {
  open.value = false
  query.value = ''
  hits.value = []
  active.value = 0
  document.documentElement.classList.remove('search-open')
}

function goto(url: string) {
  if (!url) return
  closeDialog()
  window.location.assign(url)
}

function move(delta: number) {
  if (!hits.value.length) return
  active.value = (active.value + delta + hits.value.length) % hits.value.length
  nextTick(() => {
    const el = listEl.value?.querySelector('.is-active')
    el?.scrollIntoView({ block: 'nearest' })
  })
}

function onKeydown(e: KeyboardEvent) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    open.value ? closeDialog() : openDialog()
    return
  }
  if (!open.value) return
  if (e.key === 'Escape') closeDialog()
  else if (e.key === 'ArrowDown') {
    e.preventDefault()
    move(1)
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    move(-1)
  } else if (e.key === 'Enter') {
    e.preventDefault()
    if (hits.value[active.value]) goto(hits.value[active.value].url)
  }
}

watch(open, (v) => {
  document.documentElement.style.overflow = v ? 'hidden' : ''
})

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  clearTimeout(timer)
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <div class="pfsearch">
    <button class="pfsearch__btn" aria-label="搜索" @click="openDialog">
      <ModuleIcon name="search" :size="16" />
      <span class="pfsearch__label">搜索</span>
      <kbd class="pfsearch__kbd">Ctrl K</kbd>
    </button>

    <Transition name="fade">
      <div v-if="open" class="pfsearch__mask" @click.self="closeDialog">
        <div class="pfsearch__panel" role="dialog" aria-modal="true">
          <div class="pfsearch__bar">
            <ModuleIcon name="search" :size="17" />
            <input
              ref="inputEl"
              v-model="query"
              class="pfsearch__input"
              type="text"
              placeholder="搜索章节、概念、模板…"
              @input="onInput"
            />
            <button class="pfsearch__close" aria-label="关闭" @click="closeDialog">
              <ModuleIcon name="close" :size="15" />
            </button>
          </div>

          <div class="pfsearch__body">
            <p v-if="error" class="pfsearch__tip">{{ error }}</p>
            <p v-else-if="!hasQuery" class="pfsearch__tip">
              输入关键词开始搜索，支持中文分词。↑ ↓ 选择，Enter 打开，Esc 关闭。
            </p>
            <p v-else-if="loading" class="pfsearch__tip">搜索中…</p>
            <p v-else-if="!hits.length" class="pfsearch__tip">
              没有匹配结果，试试更短的关键词。
            </p>

            <ul v-else ref="listEl" class="pfsearch__list">
              <li
                v-for="(h, i) in hits"
                :key="h.url + i"
                class="pfsearch__item"
                :class="{ 'is-active': i === active }"
                @mouseenter="active = i"
                @click="goto(h.url)"
              >
                <div class="pfsearch__meta">
                  <span class="pfsearch__mod">{{ h.module }}</span>
                  <span class="pfsearch__title">{{ h.title }}</span>
                </div>
                <!-- eslint-disable-next-line vue/no-v-html -->
                <p class="pfsearch__excerpt" v-html="h.excerpt"></p>
              </li>
            </ul>
          </div>

          <footer class="pfsearch__foot">
            <span><kbd>↑</kbd><kbd>↓</kbd> 选择</span>
            <span><kbd>Enter</kbd> 打开</span>
            <span><kbd>Esc</kbd> 关闭</span>
          </footer>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.pfsearch__btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0 10px;
  height: 36px;
  border: 1px solid var(--ac-border);
  border-radius: var(--ac-radius-pill);
  background: var(--ac-bg-soft);
  color: var(--vp-c-text-2);
  font-family: inherit;
  font-size: 13.5px;
  cursor: pointer;
  transition:
    border-color var(--ac-duration) var(--ac-ease),
    color var(--ac-duration) var(--ac-ease);
}

.pfsearch__btn:hover {
  border-color: var(--vp-c-brand-2);
  color: var(--vp-c-brand-1);
}

.pfsearch__label {
  font-weight: 500;
}

.pfsearch__kbd,
.pfsearch__foot kbd {
  font-family: var(--ac-font-mono);
  font-size: 11px;
  padding: 1px 5px;
  border-radius: var(--ac-radius-xs);
  border: 1px solid var(--ac-border);
  color: var(--vp-c-text-3);
}

.pfsearch__mask {
  position: fixed;
  inset: 0;
  z-index: 120;
  display: flex;
  justify-content: center;
  padding: 10vh 16px 16px;
  background: rgba(6, 9, 18, 0.62);
  backdrop-filter: blur(6px);
}

.pfsearch__panel {
  display: flex;
  flex-direction: column;
  width: min(680px, 100%);
  max-height: 72vh;
  border: 1px solid var(--ac-border);
  border-radius: var(--ac-radius-lg);
  background: var(--vp-c-bg);
  box-shadow: var(--ac-shadow-lg);
  overflow: hidden;
}

.pfsearch__bar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 16px;
  border-bottom: 1px solid var(--ac-divider);
  color: var(--vp-c-text-3);
}

.pfsearch__input {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  font-family: inherit;
  font-size: 15.5px;
  color: var(--vp-c-text-1);
}

.pfsearch__input::placeholder {
  color: var(--vp-c-text-3);
}

.pfsearch__close {
  display: inline-flex;
  padding: 4px;
  border: none;
  border-radius: var(--ac-radius-xs);
  background: transparent;
  color: var(--vp-c-text-3);
  cursor: pointer;
}

.pfsearch__close:hover {
  color: var(--vp-c-text-1);
  background: var(--ac-bg-soft);
}

.pfsearch__body {
  flex: 1;
  overflow-y: auto;
  padding: 8px;
}

.pfsearch__tip {
  margin: 0;
  padding: 22px 12px;
  text-align: center;
  font-size: 14px;
  color: var(--vp-c-text-3);
}

.pfsearch__list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.pfsearch__item {
  padding: 10px 12px;
  border-radius: var(--ac-radius-md);
  cursor: pointer;
  border-left: 2px solid transparent;
}

.pfsearch__item.is-active {
  background: var(--vp-c-brand-soft);
  border-left-color: var(--vp-c-brand-1);
}

.pfsearch__meta {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 3px;
}

.pfsearch__mod {
  flex: none;
  padding: 1px 7px;
  border-radius: var(--ac-radius-xs);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-size: 11.5px;
}

.pfsearch__title {
  font-size: 14.5px;
  font-weight: 600;
  color: var(--vp-c-text-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.pfsearch__excerpt {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.7;
  color: var(--vp-c-text-2);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.pfsearch__excerpt :deep(mark) {
  padding: 0 2px;
  border-radius: 3px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.pfsearch__foot {
  display: flex;
  gap: 16px;
  padding: 10px 16px;
  border-top: 1px solid var(--ac-divider);
  font-size: 12px;
  color: var(--vp-c-text-3);
}

.pfsearch__foot span {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity var(--ac-duration) var(--ac-ease);
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (max-width: 640px) {
  .pfsearch__label,
  .pfsearch__kbd {
    display: none;
  }

  .pfsearch__btn {
    padding: 0 9px;
  }

  .pfsearch__mask {
    padding: 6vh 10px 10px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fade-enter-active,
  .fade-leave-active {
    transition: none;
  }
}
</style>

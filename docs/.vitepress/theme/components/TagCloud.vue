<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import ModuleIcon from './ModuleIcon.vue'
import { allTags, chapterMap, chapterLink, difficultyLabel } from '../../data/chapters'
import { getModule } from '../../data/modules'

const props = withDefaults(
  defineProps<{ mode?: 'cloud' | 'explorer' }>(),
  { mode: 'cloud' }
)

const tags = computed(() => allTags())
const active = ref('')

onMounted(() => {
  if (typeof window === 'undefined') return
  const q = new URLSearchParams(window.location.search).get('tag')
  if (q && tags.value.some((t) => t.name === q)) active.value = q
})

function level(count: number) {
  if (count >= 4) return 'is-lg'
  if (count >= 2) return 'is-md'
  return ''
}

function select(name: string) {
  active.value = active.value === name ? '' : name
  if (typeof window === 'undefined') return
  const url = new URL(window.location.href)
  if (active.value) url.searchParams.set('tag', active.value)
  else url.searchParams.delete('tag')
  window.history.replaceState({}, '', url)
}

const activeChapters = computed(() => {
  if (!active.value) return []
  const tag = tags.value.find((t) => t.name === active.value)
  return (tag?.slugs ?? []).map((s) => chapterMap[s]).filter(Boolean)
})
</script>

<template>
  <div class="tagcloud">
    <div class="tagcloud__cloud">
      <button
        v-for="t in tags"
        :key="t.name"
        class="tagcloud__tag"
        :class="[level(t.count), { 'is-active': active === t.name }]"
        @click="select(t.name)"
      >
        #{{ t.name }}
        <i>{{ t.count }}</i>
      </button>
    </div>

    <div v-if="mode === 'explorer'" class="tagcloud__panel">
      <p v-if="!active" class="tagcloud__hint">
        <ModuleIcon name="search" :size="14" />
        点击上方标签查看相关章节，共 {{ tags.length }} 个标签。
      </p>

      <template v-else>
        <h3 class="tagcloud__title">
          「{{ active }}」相关章节（{{ activeChapters.length }}）
        </h3>
        <ul class="tagcloud__list">
          <li v-for="c in activeChapters" :key="c.slug">
            <a class="titem" :href="chapterLink(c.slug)">
              <span class="titem__mod">{{ getModule(c.moduleId).short }}</span>
              <span class="titem__body">
                <span class="titem__name">{{ c.title }}</span>
                <span class="titem__summary">{{ c.summary }}</span>
              </span>
              <span class="titem__meta">
                <span :class="`lvl-${c.difficulty}`">{{ difficultyLabel[c.difficulty] }}</span>
                <span>{{ c.duration }}′</span>
              </span>
            </a>
          </li>
        </ul>
      </template>
    </div>
  </div>
</template>

<style scoped>
.tagcloud__cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tagcloud__tag {
  display: inline-flex;
  align-items: baseline;
  gap: 5px;
  padding: 5px 12px;
  border: 1px solid var(--ac-border);
  border-radius: var(--ac-radius-pill);
  background: var(--ac-bg-elev);
  color: var(--vp-c-text-2);
  font-family: inherit;
  font-size: 13px;
  cursor: pointer;
  transition: all var(--ac-duration) var(--ac-ease);
}

.tagcloud__tag i {
  font-style: normal;
  font-size: 11px;
  color: var(--vp-c-text-3);
}

.tagcloud__tag:hover {
  transform: translateY(-2px);
  border-color: var(--vp-c-brand-2);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.tagcloud__tag.is-md {
  font-size: 14px;
}

.tagcloud__tag.is-lg {
  font-size: 15.5px;
  font-weight: 600;
}

.tagcloud__tag.is-active {
  border-color: transparent;
  background: var(--ac-gradient);
  color: #fff;
}

.tagcloud__tag.is-active i {
  color: rgba(255, 255, 255, 0.75);
}

.tagcloud__panel {
  margin-top: 22px;
}

.tagcloud__hint {
  display: flex;
  align-items: center;
  gap: 7px;
  margin: 0;
  padding: 16px;
  border: 1px dashed var(--ac-border);
  border-radius: var(--ac-radius-md);
  font-size: 14px;
  color: var(--vp-c-text-3);
}

.tagcloud__title {
  margin: 0 0 12px;
  font-size: 16px;
  font-weight: 700;
  border: none;
  padding: 0;
}

.tagcloud__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 8px;
}

.titem {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 15px;
  border: 1px solid var(--ac-border);
  border-radius: var(--ac-radius-md);
  background: var(--ac-bg-elev);
  text-decoration: none;
  transition:
    transform var(--ac-duration) var(--ac-ease-out),
    border-color var(--ac-duration) var(--ac-ease);
}

.titem:hover {
  transform: translateY(-2px);
  border-color: var(--vp-c-brand-2);
  text-decoration: none;
}

.titem__mod {
  flex: none;
  padding: 2px 8px;
  border-radius: var(--ac-radius-xs);
  font-size: 11.5px;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.titem__body {
  flex: 1;
  min-width: 0;
}

.titem__name {
  display: block;
  font-size: 14.5px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.titem__summary {
  display: block;
  font-size: 13px;
  color: var(--vp-c-text-2);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.titem__meta {
  flex: none;
  display: inline-flex;
  gap: 8px;
  font-size: 12.5px;
  color: var(--vp-c-text-3);
}

.lvl-1 {
  color: #10b981;
}

.lvl-2 {
  color: #f59e0b;
}

.lvl-3 {
  color: #ef4444;
}

@media (max-width: 640px) {
  .titem {
    flex-wrap: wrap;
  }

  .titem__summary {
    white-space: normal;
  }

  .titem__meta {
    width: 100%;
    justify-content: flex-end;
  }
}

@media (prefers-reduced-motion: reduce) {
  .tagcloud__tag:hover,
  .titem:hover {
    transform: none;
  }
}
</style>

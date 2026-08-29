<script setup lang="ts">
import { computed, ref } from 'vue'
import ModuleIcon from './ModuleIcon.vue'
import { chapters, chapterLink, difficultyLabel, allTags } from '../../data/chapters'
import { modules } from '../../data/modules'

const keyword = ref('')
const status = ref<'all' | 'published' | 'draft'>('all')
const difficulty = ref<'all' | '1' | '2' | '3'>('all')
const tag = ref('all')

const tags = computed(() => allTags())

const filtered = computed(() => {
  const kw = keyword.value.trim().toLowerCase()
  return chapters.filter((c) => {
    if (status.value !== 'all' && c.status !== status.value) return false
    if (difficulty.value !== 'all' && String(c.difficulty) !== difficulty.value) return false
    if (tag.value !== 'all' && !(c.tags ?? []).includes(tag.value)) return false
    if (!kw) return true
    return (
      c.title.toLowerCase().includes(kw) ||
      c.summary.toLowerCase().includes(kw) ||
      (c.tags ?? []).some((t) => t.toLowerCase().includes(kw))
    )
  })
})

const grouped = computed(() =>
  modules
    .map((m) => ({
      id: m.id,
      title: m.title,
      accent: m.accent,
      icon: m.icon,
      dir: m.dir,
      items: filtered.value.filter((c) => c.moduleId === m.id),
    }))
    .filter((g) => g.items.length > 0)
)

function reset() {
  keyword.value = ''
  status.value = 'all'
  difficulty.value = 'all'
  tag.value = 'all'
}
</script>

<template>
  <div class="cat">
    <div class="cat__filters">
      <label class="cat__search">
        <ModuleIcon name="search" :size="15" />
        <input v-model="keyword" type="text" placeholder="搜索标题、摘要或标签…" />
      </label>

      <div class="cat__chips">
        <span class="cat__group">
          <button
            v-for="s in [
              { v: 'all', t: '全部' },
              { v: 'published', t: '已发布' },
              { v: 'draft', t: '大纲占位' },
            ]"
            :key="s.v"
            class="chip"
            :class="{ 'is-on': status === s.v }"
            @click="status = s.v as 'all' | 'published' | 'draft'"
          >
            {{ s.t }}
          </button>
        </span>

        <span class="cat__group">
          <button
            v-for="d in [
              { v: 'all', t: '难度不限' },
              { v: '1', t: '入门' },
              { v: '2', t: '进阶' },
              { v: '3', t: '高阶' },
            ]"
            :key="d.v"
            class="chip"
            :class="{ 'is-on': difficulty === d.v }"
            @click="difficulty = d.v as 'all' | '1' | '2' | '3'"
          >
            {{ d.t }}
          </button>
        </span>
      </div>

      <div class="cat__row">
        <select v-model="tag" class="cat__select">
          <option value="all">全部标签</option>
          <option v-for="t in tags" :key="t.name" :value="t.name">
            {{ t.name }}（{{ t.count }}）
          </option>
        </select>
        <span class="cat__count">命中 {{ filtered.length }} / {{ chapters.length }} 章</span>
        <button class="cat__reset" @click="reset">重置筛选</button>
      </div>
    </div>

    <p v-if="!grouped.length" class="cat__empty">
      没有符合条件的章节，试试放宽筛选条件。
    </p>

    <section v-for="g in grouped" :key="g.id" class="cat__group-block">
      <h2 class="cat__h" :style="{ '--accent': g.accent }">
        <a :href="g.dir">
          <ModuleIcon :name="g.icon" :size="17" />
          {{ g.title }}
        </a>
        <span class="cat__hnum">{{ g.items.length }} 章</span>
      </h2>
      <ul class="cat__list">
        <li v-for="c in g.items" :key="c.slug">
          <a class="citem" :href="chapterLink(c.slug)">
            <span class="citem__idx">{{ String(c.order).padStart(2, '0') }}</span>
            <span class="citem__body">
              <span class="citem__name">
                {{ c.title }}
                <em v-if="c.status === 'draft'">大纲占位</em>
              </span>
              <span class="citem__summary">{{ c.summary }}</span>
            </span>
            <span class="citem__meta">
              <span :class="`lvl-${c.difficulty}`">{{ difficultyLabel[c.difficulty] }}</span>
              <span>{{ c.duration }}′</span>
            </span>
          </a>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.cat__filters {
  padding: 16px 18px;
  border: 1px solid var(--ac-border);
  border-radius: var(--ac-radius-lg);
  background: var(--ac-bg-soft);
}

.cat__search {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 9px 13px;
  border: 1px solid var(--ac-border);
  border-radius: var(--ac-radius-pill);
  background: var(--ac-bg-elev);
  color: var(--vp-c-text-3);
}

.cat__search input {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  font-family: inherit;
  font-size: 14.5px;
  color: var(--vp-c-text-1);
}

.cat__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 12px;
}

.cat__group {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 6px;
}

.chip {
  padding: 4px 12px;
  border: 1px solid var(--ac-border);
  border-radius: var(--ac-radius-pill);
  background: transparent;
  color: var(--vp-c-text-2);
  font-family: inherit;
  font-size: 13px;
  cursor: pointer;
  transition: all var(--ac-duration) var(--ac-ease);
}

.chip:hover {
  border-color: var(--vp-c-brand-2);
}

.chip.is-on {
  border-color: transparent;
  background: var(--ac-gradient);
  color: #fff;
}

.cat__row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 12px;
}

.cat__select {
  padding: 6px 10px;
  border: 1px solid var(--ac-border);
  border-radius: var(--ac-radius-sm);
  background: var(--ac-bg-elev);
  color: var(--vp-c-text-1);
  font-family: inherit;
  font-size: 13.5px;
  cursor: pointer;
}

.cat__count {
  font-size: 13px;
  color: var(--vp-c-text-3);
}

.cat__reset {
  margin-left: auto;
  padding: 5px 12px;
  border: 1px solid var(--ac-border-strong);
  border-radius: var(--ac-radius-pill);
  background: transparent;
  color: var(--vp-c-text-2);
  font-family: inherit;
  font-size: 13px;
  cursor: pointer;
}

.cat__reset:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.cat__empty {
  margin-top: 24px;
  padding: 20px;
  border: 1px dashed var(--ac-border);
  border-radius: var(--ac-radius-md);
  text-align: center;
  font-size: 14px;
  color: var(--vp-c-text-3);
}

.cat__group-block {
  margin-top: 30px;
}

.cat__h {
  display: flex;
  align-items: center;
  gap: 9px;
  margin: 0 0 12px;
  padding: 0;
  border: none;
  font-size: 18px;
  font-weight: 700;
}

.cat__h a {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: rgb(var(--accent));
  text-decoration: none;
  border: none;
}

.cat__hnum {
  font-size: 13px;
  font-weight: 400;
  color: var(--vp-c-text-3);
}

.cat__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 6px;
}

.citem {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 11px 14px;
  border: 1px solid var(--ac-border);
  border-radius: var(--ac-radius-md);
  background: var(--ac-bg-elev);
  text-decoration: none;
  transition:
    transform var(--ac-duration) var(--ac-ease-out),
    border-color var(--ac-duration) var(--ac-ease);
}

.citem:hover {
  transform: translateY(-2px);
  border-color: var(--vp-c-brand-2);
  text-decoration: none;
}

.citem__idx {
  flex: none;
  font-family: var(--ac-font-mono);
  font-size: 12.5px;
  color: var(--vp-c-text-3);
  padding-top: 2px;
}

.citem__body {
  flex: 1;
  min-width: 0;
}

.citem__name {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.citem__name em {
  font-style: normal;
  padding: 1px 7px;
  border: 1px solid var(--ac-border);
  border-radius: var(--ac-radius-xs);
  font-size: 11px;
  font-weight: 400;
  color: var(--vp-c-text-3);
}

.citem__summary {
  display: block;
  margin-top: 2px;
  font-size: 13.5px;
  color: var(--vp-c-text-2);
}

.citem__meta {
  flex: none;
  display: inline-flex;
  gap: 9px;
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
  .citem {
    flex-wrap: wrap;
  }

  .citem__meta {
    width: 100%;
    justify-content: flex-end;
  }

  .cat__reset {
    margin-left: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .citem:hover {
    transform: none;
  }
}
</style>

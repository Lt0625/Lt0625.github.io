<script setup lang="ts">
import ModuleIcon from './ModuleIcon.vue'
import { recentChapters, difficultyLabel, chapterLink } from '../../data/chapters'
import { getModule } from '../../data/modules'

withDefaults(defineProps<{ limit?: number }>(), { limit: 6 })

const items = recentChapters(8)
</script>

<template>
  <section class="recent">
    <header class="recent__head">
      <h2>最近更新</h2>
      <p>新章节持续补充中，模块内保持从基础到进阶的顺序。</p>
    </header>

    <ul class="recent__list">
      <li v-for="c in items.slice(0, limit)" :key="c.slug">
        <a class="ritem" :href="chapterLink(c.slug)">
          <span class="ritem__mod">{{ getModule(c.moduleId).short }}</span>
          <span class="ritem__title">{{ c.title }}</span>
          <span class="ritem__meta">
            <span class="ritem__lvl" :class="`lvl-${c.difficulty}`">
              {{ difficultyLabel[c.difficulty] }}
            </span>
            <span class="ritem__dur">{{ c.duration }}′</span>
            <ModuleIcon name="arrowRight" :size="14" />
          </span>
        </a>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.recent {
  max-width: var(--ac-maxw);
  margin: 0 auto;
  padding: 72px 24px 96px;
}

.recent__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 22px;
}

.recent__head h2 {
  margin: 0;
  font-size: 22px;
  font-weight: 700;
  border: none;
  padding: 0;
}

.recent__head p {
  margin: 0;
  font-size: 14px;
  color: var(--vp-c-text-3);
}

.recent__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 10px;
}

.ritem {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 13px 16px;
  border: 1px solid var(--ac-border);
  border-radius: var(--ac-radius-md);
  background: var(--ac-bg-elev);
  text-decoration: none;
  border-bottom: 1px solid var(--ac-border);
  transition:
    transform var(--ac-duration) var(--ac-ease-out),
    border-color var(--ac-duration) var(--ac-ease);
}

.ritem:hover {
  transform: translateY(-2px);
  border-color: var(--vp-c-brand-2);
  text-decoration: none;
}

.ritem__mod {
  flex: none;
  padding: 2px 8px;
  border-radius: var(--ac-radius-xs);
  font-size: 11.5px;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.ritem__title {
  flex: 1;
  min-width: 0;
  font-size: 14.5px;
  color: var(--vp-c-text-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ritem__meta {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--vp-c-text-3);
}

.ritem__lvl {
  padding: 1px 7px;
  border-radius: var(--ac-radius-xs);
  border: 1px solid var(--ac-border);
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
  .recent {
    padding: 48px 18px 64px;
  }

  .recent__list {
    grid-template-columns: 1fr;
  }

  .ritem__title {
    white-space: normal;
  }
}
</style>

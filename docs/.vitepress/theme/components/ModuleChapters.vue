<script setup lang="ts">
import { computed } from 'vue'
import ModuleIcon from './ModuleIcon.vue'
import { chaptersByModule, difficultyLabel, chapterLink } from '../../data/chapters'
import { useProgress } from '../composables/useProgress'

const props = defineProps<{ moduleId: string }>()
const list = computed(() => chaptersByModule(props.moduleId))
const { isRead, toggle } = useProgress()
</script>

<template>
  <ul class="chapters">
    <li v-for="c in list" :key="c.slug" class="crow" :class="{ 'is-draft': c.status === 'draft' }">
      <button
        class="crow__check"
        :class="{ 'is-read': isRead(c.slug) }"
        :title="isRead(c.slug) ? '标记为未读' : '标记为已读'"
        @click="toggle(c.slug)"
      >
        <ModuleIcon name="check" :size="12" :stroke-width="3" />
      </button>

      <a class="crow__main" :href="chapterLink(c.slug)">
        <span class="crow__idx">{{ String(c.order).padStart(2, '0') }}</span>
        <span class="crow__body">
          <span class="crow__title">
            {{ c.title }}
            <span v-if="c.status === 'draft'" class="crow__badge">大纲占位</span>
          </span>
          <span class="crow__summary">{{ c.summary }}</span>
        </span>
        <span class="crow__meta">
          <span class="crow__lvl" :class="`lvl-${c.difficulty}`">
            {{ difficultyLabel[c.difficulty] }}
          </span>
          <span>{{ c.duration }}′</span>
          <ModuleIcon name="arrowRight" :size="15" />
        </span>
      </a>
    </li>
  </ul>
</template>

<style scoped>
.chapters {
  list-style: none;
  margin: 24px 0 0;
  padding: 0;
  display: grid;
  gap: 10px;
}

.crow {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.crow__check {
  flex: none;
  margin-top: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  padding: 0;
  border-radius: 50%;
  border: 1.5px solid var(--ac-border-strong);
  background: transparent;
  color: transparent;
  cursor: pointer;
  transition: all var(--ac-duration) var(--ac-ease);
}

.crow__check:hover {
  border-color: var(--vp-c-brand-1);
}

.crow__check.is-read {
  border-color: transparent;
  background: #34d399;
  color: #052e1b;
}

.crow__main {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 18px;
  border: 1px solid var(--ac-border);
  border-radius: var(--ac-radius-md);
  background: var(--ac-bg-elev);
  text-decoration: none;
  border-bottom: 1px solid var(--ac-border);
  transition:
    transform var(--ac-duration) var(--ac-ease-out),
    border-color var(--ac-duration) var(--ac-ease),
    box-shadow var(--ac-duration) var(--ac-ease);
}

.crow__main:hover {
  transform: translateY(-2px);
  border-color: var(--vp-c-brand-2);
  box-shadow: var(--ac-shadow-md);
  text-decoration: none;
}

.crow.is-draft .crow__main {
  background: transparent;
  border-style: dashed;
}

.crow__idx {
  flex: none;
  font-family: var(--ac-font-mono);
  font-size: 13px;
  color: var(--vp-c-text-3);
}

.crow__body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.crow__title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.crow__badge {
  padding: 1px 7px;
  border-radius: var(--ac-radius-xs);
  border: 1px solid var(--ac-border);
  font-size: 11px;
  font-weight: 400;
  color: var(--vp-c-text-3);
}

.crow__summary {
  font-size: 14px;
  line-height: 1.65;
  color: var(--vp-c-text-2);
}

.crow__meta {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 12.5px;
  color: var(--vp-c-text-3);
}

.crow__lvl {
  padding: 1px 8px;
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
  .crow__main {
    flex-wrap: wrap;
    gap: 8px;
    padding: 12px 14px;
  }

  .crow__meta {
    width: 100%;
    justify-content: flex-end;
  }
}
</style>

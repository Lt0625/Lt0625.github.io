<script setup lang="ts">
import { computed } from 'vue'
import ModuleIcon from './ModuleIcon.vue'
import ChapterTags from './ChapterTags.vue'
import { chapterMap, difficultyLabel } from '../../data/chapters'
import { getModule } from '../../data/modules'
import { useProgress } from '../composables/useProgress'

const props = defineProps<{ slug: string }>()

const chapter = computed(() => chapterMap[props.slug])
const mod = computed(() => (chapter.value ? getModule(chapter.value.moduleId) : null))
const { isRead, toggle } = useProgress()
</script>

<template>
  <div v-if="chapter" class="cmet">
    <div class="cmet__row">
      <a class="cmet__mod" :href="mod.dir">
        <ModuleIcon :name="mod.icon" :size="14" />
        {{ mod.title }}
      </a>

      <span class="cmet__item">
        <ModuleIcon name="clock" :size="13" />
        {{ chapter.duration }} 分钟
      </span>

      <span class="cmet__item">
        <span class="cmet__dots" aria-hidden="true">
          <i v-for="n in 3" :key="n" :class="{ on: n <= chapter.difficulty }"></i>
        </span>
        {{ difficultyLabel[chapter.difficulty] }}
      </span>

      <span class="cmet__item cmet__date">更新于 {{ chapter.updatedAt }}</span>

      <button
        class="cmet__btn"
        :class="{ 'is-read': isRead(chapter.slug) }"
        @click="toggle(chapter.slug)"
      >
        <ModuleIcon name="check" :size="13" :stroke-width="2.6" />
        {{ isRead(chapter.slug) ? '已读完' : '标记已读' }}
      </button>
    </div>

    <ChapterTags v-if="chapter.tags" :tags="chapter.tags" />
  </div>
</template>

<style scoped>
.cmet {
  margin: 0 0 26px;
  padding: 12px 16px;
  border: 1px solid var(--ac-border);
  border-radius: var(--ac-radius-md);
  background: var(--ac-bg-soft);
}

.cmet__row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 16px;
}

.cmet__mod {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: none;
  border: none;
}

.cmet__mod:hover {
  border: none;
  text-decoration: underline;
}

.cmet__item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--vp-c-text-2);
}

.cmet__date {
  color: var(--vp-c-text-3);
}

.cmet__dots {
  display: inline-flex;
  gap: 3px;
}

.cmet__dots i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--ac-border-strong);
}

.cmet__dots i.on {
  background: var(--vp-c-brand-1);
}

.cmet__btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-left: auto;
  padding: 5px 12px;
  border-radius: var(--ac-radius-pill);
  border: 1px solid var(--ac-border-strong);
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 12.5px;
  font-family: inherit;
  cursor: pointer;
  transition: all var(--ac-duration) var(--ac-ease);
}

.cmet__btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.cmet__btn.is-read {
  border-color: transparent;
  background: rgba(52, 211, 153, 0.16);
  color: #10b981;
}

</style>

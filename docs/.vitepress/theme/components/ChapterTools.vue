<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vitepress'
import { slugFromPath } from '../../data/chapters'
import { chapterChecklist } from '../../data/checklists'
import { chapterQuiz } from '../../data/quizzes'
import Checklist from './Checklist.vue'
import Quiz from './Quiz.vue'
import RelatedChapters from './RelatedChapters.vue'

/**
 * 章节底部学习工具区（通过 doc-after 插槽自动注入全站）
 * 是否渲染完全由数据层决定：新增章节只要在 data 里补记录，功能即自动生效。
 */
const route = useRoute()
const slug = computed(() => slugFromPath(route.path))
const items = computed(() => (slug.value ? chapterChecklist(slug.value) : []))
const questions = computed(() => (slug.value ? chapterQuiz(slug.value) : []))
const visible = computed(() => items.value.length > 0 || questions.value.length > 0)
const both = computed(() => items.value.length > 0 && questions.value.length > 0)
</script>

<template>
  <section v-if="visible" class="ctools">
    <RelatedChapters v-if="slug" :slug="slug" />

    <div class="ctools__grid" :class="{ 'is-double': both }">
      <Checklist v-if="items.length" :slug="slug" :items="items" />
      <Quiz v-if="questions.length" :slug="slug" :questions="questions" />
    </div>
  </section>
</template>

<style scoped>
.ctools {
  margin-top: 48px;
  padding-top: 32px;
  border-top: 1px solid var(--ac-divider);
}

.ctools__grid {
  display: grid;
  gap: 16px;
}

.ctools__grid.is-double {
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  align-items: start;
}

@media (max-width: 768px) {
  .ctools {
    margin-top: 36px;
    padding-top: 24px;
  }

  .ctools__grid.is-double {
    grid-template-columns: 1fr;
  }
}
</style>

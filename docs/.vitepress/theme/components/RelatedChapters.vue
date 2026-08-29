<script setup lang="ts">
import { computed } from 'vue'
import ModuleIcon from './ModuleIcon.vue'
import { relatedChapters } from '../../data/chapters'
import { getModule } from '../../data/modules'

const props = withDefaults(defineProps<{ slug: string; limit?: number }>(), {
  limit: 4,
})

const items = computed(() => relatedChapters(props.slug, props.limit))
</script>

<template>
  <nav v-if="items.length" class="rel">
    <h3 class="rel__title">
      <ModuleIcon name="gitBranch" :size="15" />
      相关章节
    </h3>
    <ul class="rel__list">
      <li v-for="c in items" :key="c.slug">
        <a class="rel__item" :href="`/` + c.slug + `.html`">
          <span class="rel__mod">{{ getModule(c.moduleId).short }}</span>
          <span class="rel__name">{{ c.title }}</span>
          <ModuleIcon name="arrowRight" :size="14" />
        </a>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.rel {
  margin-bottom: 22px;
}

.rel__title {
  display: flex;
  align-items: center;
  gap: 7px;
  margin: 0 0 10px;
  font-size: 14.5px;
  font-weight: 700;
  color: var(--vp-c-text-2);
  border: none;
  padding: 0;
}

.rel__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 8px;
}

.rel__item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 13px;
  border: 1px solid var(--ac-border);
  border-radius: var(--ac-radius-md);
  background: var(--ac-bg-elev);
  text-decoration: none;
  transition:
    transform var(--ac-duration) var(--ac-ease-out),
    border-color var(--ac-duration) var(--ac-ease);
}

.rel__item:hover {
  transform: translateY(-2px);
  border-color: var(--vp-c-brand-2);
  text-decoration: none;
}

.rel__mod {
  flex: none;
  font-size: 11.5px;
  color: var(--vp-c-brand-1);
}

.rel__name {
  flex: 1;
  min-width: 0;
  font-size: 14px;
  color: var(--vp-c-text-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.rel__item svg {
  flex: none;
  color: var(--vp-c-text-3);
}

@media (max-width: 640px) {
  .rel__list {
    grid-template-columns: 1fr;
  }

  .rel__name {
    white-space: normal;
  }
}

@media (prefers-reduced-motion: reduce) {
  .rel__item {
    transition: none;
  }

  .rel__item:hover {
    transform: none;
  }
}
</style>

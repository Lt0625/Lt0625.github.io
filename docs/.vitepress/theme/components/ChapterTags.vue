<script setup lang="ts">
defineProps<{ tags: string[] }>()

function tagHref(tag: string) {
  return `/tags.html?tag=${encodeURIComponent(tag)}`
}
</script>

<template>
  <p v-if="tags && tags.length" class="ctags">
    <a v-for="t in tags" :key="t" class="ctags__item" :href="tagHref(t)">#{{ t }}</a>
  </p>
</template>

<style scoped>
.ctags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 8px 0 0;
}

.ctags__item {
  padding: 2px 8px;
  border: 1px solid var(--ac-border);
  border-radius: var(--ac-radius-xs);
  font-size: 12px;
  color: var(--vp-c-text-3);
  text-decoration: none;
  transition: all var(--ac-duration) var(--ac-ease);
}

.ctags__item:hover {
  border-color: var(--vp-c-brand-2);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}
</style>

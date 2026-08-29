<script setup lang="ts">
import { computed } from 'vue'
import { icon } from '../icons'

const props = withDefaults(
  defineProps<{
    name: string
    size?: number | string
    strokeWidth?: number
  }>(),
  { size: 22, strokeWidth: 1.7 }
)

const path = computed(() => icon(props.name))
</script>

<template>
  <svg
    class="module-icon"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    :stroke-width="strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    v-html="path"
  />
</template>

<style scoped>
.module-icon {
  display: block;
  flex: none;
}
</style>

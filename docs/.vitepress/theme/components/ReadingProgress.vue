<script setup lang="ts">
import { useProgress } from '../composables/useProgress'

const { readCount, total, percent } = useProgress()
</script>

<template>
  <div class="rprog" :title="`已读 ${readCount} / ${total} 章`">
    <div class="rprog__bar" :style="{ width: `${percent}%` }"></div>
  </div>
</template>

<style scoped>
.rprog {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 60;
  height: 2px;
  background: transparent;
  pointer-events: none;
}

.rprog__bar {
  height: 100%;
  background: var(--ac-gradient);
  box-shadow: 0 0 12px rgba(99, 102, 241, 0.7);
  transition: width 0.4s var(--ac-ease-out);
}
</style>

<script setup lang="ts">
import { computed } from 'vue'
import ModuleIcon from './ModuleIcon.vue'
import { moduleMisconceptions } from '../../data/misconceptions'

const props = defineProps<{ moduleId: string }>()
const items = computed(() => moduleMisconceptions(props.moduleId))
</script>

<template>
  <section v-if="items.length" class="myth">
    <header class="myth__head">
      <span class="myth__icon"><ModuleIcon name="alert" :size="16" /></span>
      <h2 class="myth__title">常见误区速查</h2>
      <span class="myth__sub">先纠正认知，再看章节细节</span>
    </header>

    <ul class="myth__list">
      <li v-for="(m, i) in items" :key="i" class="myth__item">
        <div class="myth__cell myth__cell--myth">
          <span class="myth__label">
            <ModuleIcon name="close" :size="13" :stroke-width="2.4" />
            误区
          </span>
          <p>{{ m.myth }}</p>
        </div>
        <div class="myth__cell myth__cell--truth">
          <span class="myth__label">
            <ModuleIcon name="lightbulb" :size="13" :stroke-width="2.4" />
            真相
          </span>
          <p>{{ m.truth }}</p>
        </div>
        <div class="myth__cell myth__cell--action">
          <span class="myth__label">
            <ModuleIcon name="check" :size="13" :stroke-width="2.4" />
            怎么做
          </span>
          <p>{{ m.action }}</p>
        </div>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.myth {
  margin: 8px 0 4px;
}

.myth__head {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-bottom: 14px;
}

.myth__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: var(--ac-radius-xs);
  color: #f59e0b;
  background: rgba(251, 191, 36, 0.14);
}

.myth__title {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  border: none;
  padding: 0;
}

.myth__sub {
  margin-left: auto;
  font-size: 13px;
  color: var(--vp-c-text-3);
}

.myth__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 10px;
}

.myth__item {
  display: grid;
  grid-template-columns: 1fr 1.15fr 1.25fr;
  gap: 1px;
  border: 1px solid var(--ac-border);
  border-radius: var(--ac-radius-md);
  background: var(--ac-divider);
  overflow: hidden;
}

.myth__cell {
  padding: 13px 15px;
  background: var(--ac-bg-elev);
}

.myth__label {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-bottom: 6px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.myth__cell p {
  margin: 0;
  font-size: 13.8px;
  line-height: 1.7;
  color: var(--vp-c-text-2);
}

.myth__cell--myth .myth__label {
  color: #ef4444;
}

.myth__cell--truth .myth__label {
  color: #0891b2;
}

.dark .myth__cell--truth .myth__label {
  color: #22d3ee;
}

.myth__cell--action .myth__label {
  color: #10b981;
}

.myth__cell--action p {
  color: var(--vp-c-text-1);
}

@media (max-width: 900px) {
  .myth__item {
    grid-template-columns: 1fr;
  }

  .myth__sub {
    display: none;
  }
}
</style>

<script setup lang="ts">
import { computed } from 'vue'
import ModuleIcon from './ModuleIcon.vue'
import { useChecklist } from '../composables/useChecklist'

const props = defineProps<{ slug: string; items: string[] }>()

const { isChecked, toggle, doneCount } = useChecklist()

const done = computed(() => doneCount(props.slug))
const total = computed(() => props.items.length)
const percent = computed(() =>
  total.value === 0 ? 0 : Math.round((done.value / total.value) * 100)
)
</script>

<template>
  <div class="clist">
    <header class="clist__head">
      <span class="clist__icon"><ModuleIcon name="listChecks" :size="16" /></span>
      <h3 class="clist__title">本章自查清单</h3>
      <span class="clist__count">已完成 {{ done }}/{{ total }}</span>
    </header>

    <div class="clist__bar" aria-hidden="true">
      <i :style="{ width: `${percent}%` }"></i>
    </div>

    <ul class="clist__list">
      <li v-for="(item, i) in items" :key="i">
        <button
          class="clist__item"
          :class="{ 'is-done': isChecked(slug, i) }"
          :aria-pressed="isChecked(slug, i)"
          @click="toggle(slug, i)"
        >
          <span class="clist__box">
            <ModuleIcon name="check" :size="11" :stroke-width="3" />
          </span>
          <span class="clist__text">{{ item }}</span>
        </button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.clist {
  padding: 18px 20px 16px;
  border: 1px solid var(--ac-border);
  border-radius: var(--ac-radius-lg);
  background: var(--ac-bg-soft);
}

.clist__head {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-bottom: 12px;
}

.clist__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: var(--ac-radius-xs);
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.clist__title {
  margin: 0;
  font-size: 15.5px;
  font-weight: 700;
  border: none;
  padding: 0;
}

.clist__count {
  margin-left: auto;
  font-size: 12.5px;
  color: var(--vp-c-text-3);
  font-variant-numeric: tabular-nums;
}

.clist__bar {
  height: 3px;
  border-radius: var(--ac-radius-pill);
  background: var(--ac-divider);
  overflow: hidden;
}

.clist__bar i {
  display: block;
  height: 100%;
  background: var(--ac-gradient);
  transition: width 0.35s var(--ac-ease-out);
}

.clist__list {
  list-style: none;
  margin: 14px 0 0;
  padding: 0;
  display: grid;
  gap: 4px;
}

.clist__item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  width: 100%;
  padding: 8px 8px;
  border: none;
  border-radius: var(--ac-radius-sm);
  background: transparent;
  text-align: left;
  font-family: inherit;
  font-size: 14.5px;
  line-height: 1.7;
  color: var(--vp-c-text-1);
  cursor: pointer;
  transition: background var(--ac-duration) var(--ac-ease);
}

.clist__item:hover {
  background: var(--ac-bg-elev);
}

.clist__box {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  margin-top: 3px;
  border-radius: 50%;
  border: 1.5px solid var(--ac-border-strong);
  color: transparent;
  transition: all var(--ac-duration) var(--ac-ease);
}

.clist__item:hover .clist__box {
  border-color: var(--vp-c-brand-1);
}

.clist__item.is-done .clist__box {
  border-color: transparent;
  background: #34d399;
  color: #052e1b;
}

.clist__item.is-done .clist__text {
  color: var(--vp-c-text-3);
  text-decoration: line-through;
}

@media (prefers-reduced-motion: reduce) {
  .clist__bar i,
  .clist__box {
    transition: none;
  }
}
</style>

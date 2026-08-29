<script setup lang="ts">
import { computed } from 'vue'
import ModuleIcon from './ModuleIcon.vue'

type CalloutType = 'tip' | 'warn' | 'danger' | 'check' | 'todo' | 'note'

const props = withDefaults(
  defineProps<{
    type?: CalloutType
    title?: string
  }>(),
  { type: 'tip' }
)

const preset: Record<CalloutType, { icon: string; label: string }> = {
  tip: { icon: 'lightbulb', label: '提示' },
  warn: { icon: 'alert', label: '坑点' },
  danger: { icon: 'close', label: '禁止' },
  check: { icon: 'listChecks', label: '检查清单' },
  todo: { icon: 'clock', label: '待补充' },
  note: { icon: 'target', label: '说明' },
}

const meta = computed(() => preset[props.type] ?? preset.tip)
const heading = computed(() => props.title ?? meta.value.label)
</script>

<template>
  <div class="callout" :class="`callout--${type}`">
    <div class="callout__bar" aria-hidden="true"></div>
    <div class="callout__head">
      <span class="callout__icon">
        <ModuleIcon :name="meta.icon" :size="16" :stroke-width="2" />
      </span>
      <span class="callout__title">{{ heading }}</span>
    </div>
    <div class="callout__body">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.callout {
  position: relative;
  margin: 24px 0;
  padding: 16px 18px 16px 20px;
  border: 1px solid var(--callout-border);
  border-radius: var(--ac-radius-md);
  background: var(--callout-bg);
  overflow: hidden;
}

.callout__bar {
  position: absolute;
  inset: 0 auto 0 0;
  width: 3px;
  background: var(--callout-accent);
}

.callout__head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.callout__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: var(--ac-radius-xs);
  color: var(--callout-accent);
  background: var(--callout-accent-soft);
}

.callout__title {
  font-size: 14.5px;
  font-weight: 600;
  letter-spacing: 0.01em;
  color: var(--callout-accent-text);
}

.callout__body {
  font-size: 15px;
  line-height: 1.75;
  color: var(--vp-c-text-1);
}

.callout__body :deep(p) {
  margin: 8px 0;
}

.callout__body :deep(p:first-child) {
  margin-top: 0;
}

.callout__body :deep(p:last-child) {
  margin-bottom: 0;
}

.callout__body :deep(ul),
.callout__body :deep(ol) {
  margin: 8px 0;
  padding-left: 22px;
}

.callout__body :deep(li) {
  margin: 4px 0;
}

.callout__body :deep(code) {
  font-family: var(--ac-font-mono);
  font-size: 0.86em;
  padding: 0.12em 0.4em;
  border-radius: var(--ac-radius-xs);
  background: var(--vp-c-default-soft);
}

/* ---- 语义配色 ---- */
.callout--tip {
  --callout-accent: #0891b2;
  --callout-accent-soft: rgba(34, 211, 238, 0.14);
  --callout-accent-text: #0e7490;
  --callout-bg: rgba(34, 211, 238, 0.06);
  --callout-border: rgba(34, 211, 238, 0.24);
}

.callout--warn {
  --callout-accent: #d97706;
  --callout-accent-soft: rgba(251, 191, 36, 0.16);
  --callout-accent-text: #b45309;
  --callout-bg: rgba(251, 191, 36, 0.07);
  --callout-border: rgba(251, 191, 36, 0.26);
}

.callout--danger {
  --callout-accent: #dc2626;
  --callout-accent-soft: rgba(248, 113, 113, 0.16);
  --callout-accent-text: #b91c1c;
  --callout-bg: rgba(248, 113, 113, 0.07);
  --callout-border: rgba(248, 113, 113, 0.26);
}

.callout--check {
  --callout-accent: #059669;
  --callout-accent-soft: rgba(52, 211, 153, 0.16);
  --callout-accent-text: #047857;
  --callout-bg: rgba(52, 211, 153, 0.07);
  --callout-border: rgba(52, 211, 153, 0.26);
}

.callout--note {
  --callout-accent: #4f46e5;
  --callout-accent-soft: rgba(99, 102, 241, 0.14);
  --callout-accent-text: #4338ca;
  --callout-bg: rgba(99, 102, 241, 0.06);
  --callout-border: rgba(99, 102, 241, 0.24);
}

.callout--todo {
  --callout-accent: #64748b;
  --callout-accent-soft: rgba(100, 116, 139, 0.16);
  --callout-accent-text: #475569;
  --callout-bg: rgba(100, 116, 139, 0.06);
  --callout-border: rgba(100, 116, 139, 0.22);
}

.dark .callout--tip {
  --callout-accent: #22d3ee;
  --callout-accent-text: #a5f3fc;
  --callout-bg: rgba(34, 211, 238, 0.07);
  --callout-border: rgba(34, 211, 238, 0.22);
}

.dark .callout--warn {
  --callout-accent: #fbbf24;
  --callout-accent-text: #fde68a;
  --callout-bg: rgba(251, 191, 36, 0.07);
  --callout-border: rgba(251, 191, 36, 0.22);
}

.dark .callout--danger {
  --callout-accent: #f87171;
  --callout-accent-text: #fecaca;
  --callout-bg: rgba(248, 113, 113, 0.07);
  --callout-border: rgba(248, 113, 113, 0.22);
}

.dark .callout--check {
  --callout-accent: #34d399;
  --callout-accent-text: #a7f3d0;
  --callout-bg: rgba(52, 211, 153, 0.07);
  --callout-border: rgba(52, 211, 153, 0.22);
}

.dark .callout--note {
  --callout-accent: #a5b4fc;
  --callout-accent-text: #c7d2fe;
  --callout-bg: rgba(99, 102, 241, 0.08);
  --callout-border: rgba(129, 140, 248, 0.24);
}

.dark .callout--todo {
  --callout-accent: #94a3b8;
  --callout-accent-text: #cbd5e1;
  --callout-bg: rgba(148, 163, 184, 0.07);
  --callout-border: rgba(148, 163, 184, 0.2);
}
</style>

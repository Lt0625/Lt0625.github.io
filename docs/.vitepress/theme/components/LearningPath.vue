<script setup lang="ts">
import ModuleIcon from './ModuleIcon.vue'
import { stages, stageChapters, stageDuration } from '../../data/paths'
import { chapterLink } from '../../data/chapters'
import { useProgress } from '../composables/useProgress'

withDefaults(defineProps<{ compact?: boolean }>(), { compact: false })

const { isRead, toggle } = useProgress()
</script>

<template>
  <section class="path" :class="{ 'path--compact': compact }">
    <header class="path__head">
      <p class="eyebrow">学习路线</p>
      <h2>三个阶段，从校准认知到团队工程化</h2>
      <p class="path__desc">
        按阶段推进比按模块顺序读更高效：每个阶段结束都有明确的达成标准，
        可以立刻回到项目里验证。
      </p>
    </header>

    <ol class="path__stages">
      <li
        v-for="stage in stages"
        :key="stage.id"
        class="stage"
        :style="{ '--accent': stage.accent }"
      >
        <div class="stage__marker" aria-hidden="true"></div>

        <div class="stage__body">
          <div class="stage__top">
            <h3 class="stage__title">{{ stage.title }}</h3>
            <span class="stage__time">
              <ModuleIcon name="clock" :size="13" />
              约 {{ stageDuration(stage) }} 分钟
            </span>
          </div>

          <p class="stage__sub">{{ stage.subtitle }}</p>
          <p class="stage__goal">{{ stage.goal }}</p>

          <ul class="stage__list">
            <li v-for="(c, i) in stageChapters(stage)" :key="c.slug" class="node">
              <button
                v-if="!compact"
                class="node__check"
                :class="{ 'is-read': isRead(c.slug) }"
                :title="isRead(c.slug) ? '标记为未读' : '标记为已读'"
                @click="toggle(c.slug)"
              >
                <ModuleIcon name="check" :size="12" :stroke-width="3" />
              </button>
              <a class="node__link" :href="chapterLink(c.slug)">
                <span class="node__idx">{{ String(i + 1).padStart(2, '0') }}</span>
                <span class="node__title">{{ c.title }}</span>
                <span v-if="c.status === 'draft'" class="node__tag">大纲</span>
              </a>
              <span class="node__dur">{{ c.duration }}′</span>
            </li>
          </ul>
        </div>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.path {
  max-width: var(--ac-maxw);
  margin: 0 auto;
  padding: 84px 24px 24px;
}

.eyebrow {
  margin: 0 0 10px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--vp-c-brand-1);
}

.path__head {
  max-width: 720px;
  margin-bottom: 44px;
}

.path__head h2 {
  margin: 0 0 12px;
  font-size: 30px;
  font-weight: 700;
  letter-spacing: -0.015em;
  border: none;
  padding: 0;
}

.path__desc {
  margin: 0;
  font-size: 15.5px;
  line-height: 1.8;
  color: var(--vp-c-text-2);
}

.path__stages {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 22px;
}

.path--compact .path__stages {
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 18px;
}

.stage {
  position: relative;
  display: flex;
  gap: 18px;
  padding-left: 4px;
}

.stage__marker {
  flex: none;
  width: 3px;
  border-radius: var(--ac-radius-pill);
  background: linear-gradient(
    180deg,
    rgb(var(--accent) / 0.9) 0%,
    rgb(var(--accent) / 0.15) 100%
  );
}

.stage__body {
  flex: 1;
  min-width: 0;
  padding: 20px 22px 18px;
  border: 1px solid var(--ac-border);
  border-radius: var(--ac-radius-lg);
  background: var(--ac-bg-elev);
  transition:
    transform var(--ac-duration) var(--ac-ease-out),
    box-shadow var(--ac-duration) var(--ac-ease);
}

.path--compact .stage__body:hover {
  transform: translateY(-3px);
  box-shadow: var(--ac-shadow-lg);
}

.stage__top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.stage__title {
  margin: 0;
  font-size: 19px;
  font-weight: 700;
  border: none;
  padding: 0;
  color: rgb(var(--accent));
}

.stage__time {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12.5px;
  color: var(--vp-c-text-3);
}

.stage__sub {
  margin: 6px 0 0;
  font-size: 14.5px;
  font-weight: 500;
  color: var(--vp-c-text-1);
}

.stage__goal {
  margin: 8px 0 16px;
  font-size: 14px;
  line-height: 1.75;
  color: var(--vp-c-text-2);
}

.stage__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 2px;
}

.node {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 8px;
  border-radius: var(--ac-radius-sm);
  transition: background var(--ac-duration) var(--ac-ease);
}

.node:hover {
  background: var(--ac-bg-soft);
}

.node__check {
  flex: none;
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

.node__check:hover {
  border-color: rgb(var(--accent));
}

.node__check.is-read {
  border-color: transparent;
  background: #34d399;
  color: #052e1b;
}

.node__link {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 14.5px;
  color: var(--vp-c-text-1);
  text-decoration: none;
  border: none;
}

.node__link:hover {
  color: rgb(var(--accent));
  border: none;
}

.node__idx {
  flex: none;
  font-family: var(--ac-font-mono);
  font-size: 12px;
  color: var(--vp-c-text-3);
}

.node__title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.node__tag {
  flex: none;
  padding: 1px 6px;
  border-radius: var(--ac-radius-xs);
  font-size: 11px;
  color: var(--vp-c-text-3);
  background: var(--ac-bg-soft);
  border: 1px solid var(--ac-border);
}

.node__dur {
  flex: none;
  font-size: 12.5px;
  color: var(--vp-c-text-3);
  font-variant-numeric: tabular-nums;
}

@media (max-width: 640px) {
  .path {
    padding: 56px 18px 16px;
  }

  .path__head h2 {
    font-size: 24px;
  }

  .stage {
    gap: 12px;
  }

  .stage__body {
    padding: 16px 16px 14px;
  }
}
</style>

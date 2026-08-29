<script setup lang="ts">
import { computed } from 'vue'
import ModuleIcon from './ModuleIcon.vue'
import { modules } from '../../data/modules'
import { chaptersByModule } from '../../data/chapters'

interface Card {
  id: string
  title: string
  description: string
  icon: string
  accent: string
  dir: string
  total: number
  published: number
  dist: { level: number; count: number }[]
}

const cards = computed<Card[]>(() =>
  modules.map((m) => {
    const list = chaptersByModule(m.id)
    const dist = [1, 2, 3].map((level) => ({
      level,
      count: list.filter((c) => c.difficulty === level).length,
    }))
    return {
      id: m.id,
      title: m.title,
      description: m.description,
      icon: m.icon,
      accent: m.accent,
      dir: m.dir,
      total: list.length,
      published: list.filter((c) => c.status === 'published').length,
      dist,
    }
  })
)
</script>

<template>
  <section class="modules">
    <header class="modules__head">
      <p class="eyebrow">知识体系</p>
      <h2>八大模块，从认知到 Agent 工程</h2>
      <p class="modules__desc">
        模块之间按依赖关系排列：先校准认知，再练输入与工具，最后进入工程化与 Agent 实战。
        每层都可以单独查阅，不必从头读到尾。
      </p>
    </header>

    <div class="modules__grid">
      <a
        v-for="(c, i) in cards"
        :key="c.id"
        class="mcard"
        :href="c.dir"
        :style="{ '--accent': c.accent, '--delay': `${i * 60}ms` }"
      >
        <span class="mcard__icon"><ModuleIcon :name="c.icon" :size="22" /></span>
        <h3 class="mcard__title">{{ c.title }}</h3>
        <p class="mcard__desc">{{ c.description }}</p>

        <div class="mcard__dist" :title="`难度分布：入门 / 进阶 / 高阶`">
          <span
            v-for="d in c.dist"
            :key="d.level"
            class="mcard__seg"
            :class="`mcard__seg--${d.level}`"
            :style="{ flexGrow: d.count || 0.001 }"
          ></span>
        </div>

        <footer class="mcard__foot">
          <span>{{ c.total }} 章 · 已发布 {{ c.published }}</span>
          <span class="mcard__go"><ModuleIcon name="arrowRight" :size="15" /></span>
        </footer>
      </a>
    </div>
  </section>
</template>

<style scoped>
.modules {
  max-width: var(--ac-maxw);
  margin: 0 auto;
  padding: 84px 24px 24px;
}

.modules__head {
  max-width: 720px;
  margin-bottom: 40px;
}

.eyebrow {
  margin: 0 0 10px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--vp-c-brand-1);
}

.modules__head h2 {
  margin: 0 0 12px;
  font-size: 30px;
  font-weight: 700;
  letter-spacing: -0.015em;
  border: none;
  padding: 0;
}

.modules__desc {
  margin: 0;
  font-size: 15.5px;
  line-height: 1.8;
  color: var(--vp-c-text-2);
}

.modules__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(272px, 1fr));
  gap: 18px;
}

.mcard {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 22px 22px 18px;
  border-radius: var(--ac-radius-lg);
  border: 1px solid var(--ac-border);
  background: var(--ac-bg-elev);
  text-decoration: none;
  overflow: hidden;
  transition:
    transform var(--ac-duration) var(--ac-ease-out),
    border-color var(--ac-duration) var(--ac-ease),
    box-shadow var(--ac-duration) var(--ac-ease);
}

.mcard::before {
  content: '';
  position: absolute;
  inset: 0;
  opacity: 0;
  background: radial-gradient(
    120% 90% at 12% 0%,
    rgb(var(--accent) / 0.16) 0%,
    transparent 62%
  );
  transition: opacity var(--ac-duration) var(--ac-ease);
}

.mcard:hover {
  transform: translateY(-4px);
  border-color: rgb(var(--accent) / 0.5);
  box-shadow: var(--ac-shadow-lg);
  text-decoration: none;
}

.mcard:hover::before {
  opacity: 1;
}

.mcard > * {
  position: relative;
}

.mcard__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  margin-bottom: 16px;
  border-radius: var(--ac-radius-md);
  color: rgb(var(--accent));
  background: rgb(var(--accent) / 0.12);
  border: 1px solid rgb(var(--accent) / 0.26);
}

.mcard__title {
  margin: 0 0 8px;
  font-size: 18px;
  font-weight: 700;
  border: none;
  padding: 0;
  color: var(--vp-c-text-1);
}

.mcard__desc {
  flex: 1;
  margin: 0 0 18px;
  font-size: 14.5px;
  line-height: 1.75;
  color: var(--vp-c-text-2);
}

.mcard__dist {
  display: flex;
  gap: 4px;
  height: 4px;
  margin-bottom: 14px;
  border-radius: var(--ac-radius-pill);
  overflow: hidden;
  background: var(--ac-divider);
}

.mcard__seg {
  border-radius: var(--ac-radius-pill);
}

.mcard__seg--1 {
  background: #34d399;
}

.mcard__seg--2 {
  background: #fbbf24;
}

.mcard__seg--3 {
  background: #f87171;
}

.mcard__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
  color: var(--vp-c-text-3);
}

.mcard__go {
  display: inline-flex;
  color: rgb(var(--accent));
  transition: transform var(--ac-duration) var(--ac-ease);
}

.mcard:hover .mcard__go {
  transform: translateX(4px);
}

@media (max-width: 640px) {
  .modules {
    padding: 56px 18px 16px;
  }

  .modules__head h2 {
    font-size: 24px;
  }

  .modules__grid {
    grid-template-columns: 1fr;
  }
}
</style>

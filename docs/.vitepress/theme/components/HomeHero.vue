<script setup lang="ts">
import { computed } from 'vue'
import ModuleIcon from './ModuleIcon.vue'
import { chapters, publishedChapters } from '../../data/chapters'
import { stages } from '../../data/paths'

const totalMinutes = chapters.reduce((s, c) => s + c.duration, 0)

const stats = computed(() => [
  { value: String(chapters.length), label: '章节规划' },
  { value: String(publishedChapters().length), label: '已发布正文' },
  { value: `${(totalMinutes / 60).toFixed(1)}h`, label: '全文阅读' },
  { value: String(stages.length), label: '进阶阶段' },
])
</script>

<template>
  <section class="hero">
    <div class="hero__glow" aria-hidden="true"></div>
    <div class="hero__grid" aria-hidden="true"></div>

    <div class="hero__inner">
      <span class="hero__badge">
        <ModuleIcon name="sparkles" :size="14" :stroke-width="2" />
        工具中立 · 面向有经验开发者
      </span>

      <h1 class="hero__title">
        把 AI 编程从「会用」<br />变成<span class="hero__grad">工程能力</span>
      </h1>

      <p class="hero__lede">
        这里不教你写代码。我们解决下一个问题：如何把<strong>概率性的模型输出</strong>，
        变成<strong>可验证、可复现、可交付</strong>的工程产出 ——
        用工具无关的方法论，而不是「某个按钮在哪」。
      </p>

      <div class="hero__actions">
        <a class="btn btn--primary" href="/guide/">
          开始学习
          <ModuleIcon name="arrowRight" :size="16" :stroke-width="2.2" />
        </a>
        <a class="btn btn--ghost" href="/guide/#learning-path">
          <ModuleIcon name="gitBranch" :size="16" />
          查看学习路线
        </a>
      </div>

      <dl class="hero__stats">
        <div v-for="s in stats" :key="s.label" class="stat">
          <dt>{{ s.value }}</dt>
          <dd>{{ s.label }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  padding: 92px 24px 84px;
  background: #f6f7fc;
  border-bottom: 1px solid var(--ac-divider);
}

.dark .hero {
  background: var(--ac-bg);
}

.hero__glow {
  position: absolute;
  inset: -30% -10% auto -10%;
  height: 640px;
  pointer-events: none;
  background:
    radial-gradient(46% 44% at 24% 34%, rgba(99, 102, 241, 0.34) 0%, transparent 70%),
    radial-gradient(40% 38% at 76% 26%, rgba(34, 211, 238, 0.26) 0%, transparent 72%);
}

.dark .hero__glow {
  background:
    radial-gradient(46% 44% at 24% 32%, rgba(99, 102, 241, 0.48) 0%, transparent 70%),
    radial-gradient(40% 38% at 76% 24%, rgba(34, 211, 238, 0.32) 0%, transparent 72%);
}

.hero__grid {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    linear-gradient(to right, rgba(99, 102, 241, 0.14) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(99, 102, 241, 0.14) 1px, transparent 1px);
  background-size: 56px 56px;
  mask-image: radial-gradient(70% 62% at 50% 28%, #000 0%, transparent 78%);
  -webkit-mask-image: radial-gradient(70% 62% at 50% 28%, #000 0%, transparent 78%);
}

.hero__inner {
  position: relative;
  max-width: 940px;
  margin: 0 auto;
  text-align: center;
}

.hero__badge {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 14px;
  border-radius: var(--ac-radius-pill);
  border: 1px solid rgba(99, 102, 241, 0.32);
  background: rgba(99, 102, 241, 0.1);
  color: #4f46e5;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.02em;
  backdrop-filter: blur(8px);
}

.dark .hero__badge {
  color: #c7d2fe;
  border-color: rgba(129, 140, 248, 0.4);
  background: rgba(99, 102, 241, 0.16);
}

.hero__title {
  margin: 26px 0 18px;
  font-size: clamp(34px, 5.4vw, 58px);
  font-weight: 800;
  line-height: 1.18;
  letter-spacing: -0.02em;
  color: #0f172a;
}

.dark .hero__title {
  color: #f1f5f9;
}

.hero__grad {
  background: var(--ac-gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  padding: 0 0.06em;
}

.hero__lede {
  max-width: 660px;
  margin: 0 auto;
  font-size: 17px;
  line-height: 1.85;
  color: #475569;
}

.dark .hero__lede {
  color: #b6c2d4;
}

.hero__lede strong {
  color: #1e293b;
  font-weight: 600;
}

.dark .hero__lede strong {
  color: #e6eaf2;
}

.hero__actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 34px;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  border-radius: var(--ac-radius-pill);
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  border: 1px solid transparent;
  transition:
    transform var(--ac-duration) var(--ac-ease),
    box-shadow var(--ac-duration) var(--ac-ease),
    background var(--ac-duration) var(--ac-ease);
}

.btn:hover {
  transform: translateY(-2px);
  text-decoration: none;
}

.btn--primary {
  color: #fff;
  background: var(--ac-gradient);
  box-shadow: 0 12px 28px -12px rgba(99, 102, 241, 0.9);
}

.btn--primary:hover {
  box-shadow: 0 18px 36px -12px rgba(99, 102, 241, 1);
}

.btn--ghost {
  color: #334155;
  background: rgba(255, 255, 255, 0.72);
  border-color: rgba(15, 23, 42, 0.12);
  backdrop-filter: blur(8px);
}

.dark .btn--ghost {
  color: #e6eaf2;
  background: rgba(148, 163, 184, 0.1);
  border-color: rgba(148, 163, 184, 0.24);
}

.hero__stats {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
  margin: 48px 0 0;
}

.stat {
  min-width: 116px;
  padding: 14px 20px;
  border-radius: var(--ac-radius-md);
  border: 1px solid rgba(15, 23, 42, 0.08);
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(10px);
}

.dark .stat {
  border-color: rgba(148, 163, 184, 0.16);
  background: rgba(19, 26, 43, 0.6);
}

.stat dt {
  font-size: 24px;
  font-weight: 700;
  letter-spacing: -0.01em;
  background: var(--ac-gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.stat dd {
  margin: 2px 0 0;
  font-size: 12.5px;
  color: #64748b;
}

.dark .stat dd {
  color: #94a3b8;
}

@media (max-width: 640px) {
  .hero {
    padding: 64px 18px 56px;
  }

  .hero__lede {
    font-size: 15.5px;
    text-align: left;
  }

  .hero__title {
    text-align: left;
  }

  .hero__actions {
    justify-content: flex-start;
  }

  .stat {
    min-width: 92px;
    padding: 10px 14px;
  }
}
</style>

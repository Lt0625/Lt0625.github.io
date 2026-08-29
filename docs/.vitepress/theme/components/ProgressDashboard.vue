<script setup lang="ts">
import { computed } from 'vue'
import ModuleIcon from './ModuleIcon.vue'
import { modules } from '../../data/modules'
import { chapters, chaptersByModule, chapterLink } from '../../data/chapters'
import { checklists } from '../../data/checklists'
import { useProgress } from '../composables/useProgress'
import { useChecklist } from '../composables/useChecklist'
import { useQuiz } from '../composables/useQuiz'

const { readMap, readCount, total, percent, isRead, reset: resetRead } = useProgress()
const { totalDone, reset: resetChecklist } = useChecklist()
const { results, averageScore, finishedCount, reset: resetQuiz } = useQuiz()

const R = 52
const CIRC = 2 * Math.PI * R
const offset = computed(() => CIRC * (1 - percent.value / 100))

const moduleStats = computed(() =>
  modules.map((m) => {
    const list = chaptersByModule(m.id)
    const done = list.filter((c) => isRead(c.slug)).length
    return {
      id: m.id,
      title: m.title,
      accent: m.accent,
      done,
      total: list.length,
      percent: list.length ? Math.round((done / list.length) * 100) : 0,
    }
  })
)

const checklistTotal = computed(() =>
  checklists.reduce((sum, c) => sum + c.items.length, 0)
)

const readList = computed(() => chapters.filter((c) => isRead(c.slug)))

function exportData() {
  if (typeof window === 'undefined') return
  const payload = {
    exportedAt: new Date().toISOString(),
    read: readList.value.map((c) => c.slug),
    checklists: JSON.parse(window.localStorage.getItem('aicoding:checklist:v1') || '{}'),
    quizzes: JSON.parse(window.localStorage.getItem('aicoding:quiz:v1') || '{}'),
  }
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json',
  })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'ai-coding-progress.json'
  a.click()
  URL.revokeObjectURL(url)
}

function resetAll() {
  if (typeof window === 'undefined') return
  if (!window.confirm('确定要清空全部学习记录吗？此操作不可恢复。')) return
  resetRead()
  resetChecklist()
  resetQuiz()
  window.location.reload()
}
</script>

<template>
  <div class="pdash">
    <section class="pdash__hero">
      <svg class="ring" viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#6366F1" />
            <stop offset="100%" stop-color="#22D3EE" />
          </linearGradient>
        </defs>
        <circle class="ring__bg" cx="60" cy="60" :r="R" />
        <circle
          class="ring__fg"
          cx="60"
          cy="60"
          :r="R"
          stroke="url(#ringGrad)"
          :stroke-dasharray="CIRC"
          :stroke-dashoffset="offset"
        />
      </svg>
      <div class="pdash__num">
        <strong>{{ percent }}<i>%</i></strong>
        <span>{{ readCount }} / {{ total }} 章已读</span>
      </div>
    </section>

    <div class="pdash__stats">
      <div class="stat">
        <span class="stat__val">{{ readCount }}</span>
        <span class="stat__label">已读章节</span>
      </div>
      <div class="stat">
        <span class="stat__val">{{ averageScore }}<i>%</i></span>
        <span class="stat__label">测验平均分（{{ finishedCount }} 章）</span>
      </div>
      <div class="stat">
        <span class="stat__val">{{ totalDone }}<i>/{{ checklistTotal }}</i></span>
        <span class="stat__label">自查项已完成</span>
      </div>
    </div>

    <section class="pdash__block">
      <h2 class="pdash__h">分模块进度</h2>
      <ul class="mods">
        <li v-for="m in moduleStats" :key="m.id" class="modrow">
          <span class="modrow__name">{{ m.title }}</span>
          <span class="modrow__bar" :style="{ '--accent': m.accent }">
            <i :style="{ width: `${m.percent}%` }"></i>
          </span>
          <span class="modrow__num">{{ m.done }}/{{ m.total }}</span>
        </li>
      </ul>
    </section>

    <section class="pdash__block">
      <h2 class="pdash__h">已读章节</h2>
      <p v-if="!readList.length" class="pdash__empty">
        还没有记录。在任意章节页点击右上角「标记已读」即可开始积累。
      </p>
      <ul v-else class="readlist">
        <li v-for="c in readList" :key="c.slug">
          <a :href="chapterLink(c.slug)">{{ c.title }}</a>
        </li>
      </ul>
    </section>

    <section class="pdash__block">
      <h2 class="pdash__h">测验记录</h2>
      <p v-if="!Object.keys(results).length" class="pdash__empty">
        还没有测验记录。每章底部的测验会自动记录得分。
      </p>
      <ul v-else class="scorelist">
        <li v-for="(r, slug) in results" :key="slug">
          <a :href="chapterLink(slug)">{{ (chapters.find((c) => c.slug === slug) || {}).title || slug }}</a>
          <span class="scorelist__val" :class="{ 'is-perfect': r.correct === r.total }">
            {{ r.correct }}/{{ r.total }}
          </span>
        </li>
      </ul>
    </section>

    <footer class="pdash__foot">
      <button class="btn btn--ghost" @click="exportData">
        <ModuleIcon name="download" :size="15" />
        导出记录
      </button>
      <button class="btn btn--danger" @click="resetAll">
        <ModuleIcon name="refresh" :size="15" />
        清空全部记录
      </button>
      <p class="pdash__note">
        进度保存在浏览器本地（localStorage），换设备或清缓存会丢失，可先导出备份。
      </p>
    </footer>
  </div>
</template>

<style scoped>
.pdash__hero {
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 22px 24px;
  border: 1px solid var(--ac-border);
  border-radius: var(--ac-radius-lg);
  background: var(--ac-bg-soft);
}

.ring {
  width: 116px;
  height: 116px;
  flex: none;
  transform: rotate(-90deg);
}

.ring__bg,
.ring__fg {
  fill: none;
  stroke-width: 9;
  stroke-linecap: round;
}

.ring__bg {
  stroke: var(--ac-divider);
}

.ring__fg {
  transition: stroke-dashoffset 0.5s var(--ac-ease-out);
}

.pdash__num strong {
  display: block;
  font-size: 40px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.02em;
  background: var(--ac-gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.pdash__num strong i {
  font-size: 20px;
  font-style: normal;
  margin-left: 2px;
}

.pdash__num span {
  display: block;
  margin-top: 6px;
  font-size: 14px;
  color: var(--vp-c-text-2);
}

.pdash__stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 12px;
  margin-top: 16px;
}

.stat {
  padding: 16px 18px;
  border: 1px solid var(--ac-border);
  border-radius: var(--ac-radius-md);
  background: var(--ac-bg-elev);
}

.stat__val {
  display: block;
  font-size: 26px;
  font-weight: 700;
  color: var(--vp-c-text-1);
  font-variant-numeric: tabular-nums;
}

.stat__val i {
  font-style: normal;
  font-size: 15px;
  color: var(--vp-c-text-3);
}

.stat__label {
  display: block;
  margin-top: 4px;
  font-size: 13px;
  color: var(--vp-c-text-3);
}

.pdash__block {
  margin-top: 28px;
}

.pdash__h {
  margin: 0 0 12px;
  font-size: 17px;
  font-weight: 700;
  border: none;
  padding: 0;
}

.mods,
.readlist,
.scorelist {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 8px;
}

.modrow {
  display: flex;
  align-items: center;
  gap: 12px;
}

.modrow__name {
  flex: none;
  width: 128px;
  font-size: 14px;
  color: var(--vp-c-text-2);
}

.modrow__bar {
  flex: 1;
  height: 7px;
  border-radius: var(--ac-radius-pill);
  background: var(--ac-divider);
  overflow: hidden;
}

.modrow__bar i {
  display: block;
  height: 100%;
  border-radius: var(--ac-radius-pill);
  background: rgb(var(--accent));
  transition: width 0.4s var(--ac-ease-out);
}

.modrow__num {
  flex: none;
  width: 48px;
  text-align: right;
  font-size: 13px;
  color: var(--vp-c-text-3);
  font-variant-numeric: tabular-nums;
}

.readlist li a,
.scorelist li a {
  font-size: 14.5px;
  color: var(--vp-c-text-1);
  text-decoration: none;
  border: none;
}

.readlist li a:hover,
.scorelist li a:hover {
  color: var(--vp-c-brand-1);
  border: none;
}

.scorelist li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  border: 1px solid var(--ac-border);
  border-radius: var(--ac-radius-sm);
  background: var(--ac-bg-elev);
}

.scorelist__val {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.scorelist__val.is-perfect {
  color: #10b981;
}

.pdash__empty {
  margin: 0;
  padding: 16px;
  border: 1px dashed var(--ac-border);
  border-radius: var(--ac-radius-md);
  font-size: 14px;
  color: var(--vp-c-text-3);
}

.pdash__foot {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 32px;
  padding-top: 20px;
  border-top: 1px solid var(--ac-divider);
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 16px;
  border-radius: var(--ac-radius-pill);
  border: 1px solid var(--ac-border-strong);
  background: transparent;
  color: var(--vp-c-text-2);
  font-family: inherit;
  font-size: 13.5px;
  cursor: pointer;
  transition: all var(--ac-duration) var(--ac-ease);
}

.btn--ghost:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.btn--danger:hover {
  border-color: #f87171;
  color: #f87171;
}

.pdash__note {
  flex: 1;
  min-width: 220px;
  margin: 0;
  font-size: 12.5px;
  color: var(--vp-c-text-3);
}

@media (max-width: 640px) {
  .pdash__hero {
    flex-direction: column;
    text-align: center;
    gap: 14px;
  }

  .modrow__name {
    width: 92px;
    font-size: 13px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ring__fg,
  .modrow__bar i {
    transition: none;
  }
}
</style>

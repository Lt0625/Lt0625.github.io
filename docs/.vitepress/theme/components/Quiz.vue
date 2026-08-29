<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import ModuleIcon from './ModuleIcon.vue'
import type { QuizQuestion } from '../../data/quizzes'
import { useQuiz } from '../composables/useQuiz'

const props = defineProps<{ slug: string; questions: QuizQuestion[] }>()

const { saveResult, clearResult, resultOf } = useQuiz()
const answers = ref<Record<number, number>>({})
const saved = computed(() => resultOf(props.slug))

// 刷新后从已保存结果恢复作答，直接呈现「已完成」状态（而非可重做的空白）
if (saved.value?.answers && !Object.keys(answers.value).length) {
  answers.value = { ...saved.value.answers }
}
const finished = computed(
  () => Object.keys(answers.value).length === props.questions.length
)
const correctCount = computed(
  () =>
    props.questions.filter((q, i) => answers.value[i] === q.answer).length
)

function pick(qIndex: number, oIndex: number) {
  if (answers.value[qIndex] !== undefined) return
  answers.value[qIndex] = oIndex
}

function redo() {
  answers.value = {}
  clearResult(props.slug)
}

function stateOf(qIndex: number, oIndex: number) {
  const picked = answers.value[qIndex]
  const q = props.questions[qIndex]
  if (picked === undefined) return ''
  if (oIndex === q.answer) return picked === q.answer ? 'is-right' : 'is-answer'
  if (oIndex === picked) return 'is-wrong'
  return ''
}

watch(finished, (done) => {
  if (done)
    saveResult(props.slug, correctCount.value, props.questions.length, answers.value)
})
</script>

<template>
  <div class="quiz">
    <header class="quiz__head">
      <span class="quiz__icon"><ModuleIcon name="target" :size="16" /></span>
      <h3 class="quiz__title">本章测验</h3>
      <span class="quiz__score">
        {{ Object.keys(answers).length }}/{{ questions.length }} 题
        <template v-if="Object.keys(answers).length">
          · 答对 {{ correctCount }}
        </template>
      </span>
    </header>

    <p v-if="saved && !Object.keys(answers).length" class="quiz__saved">
      上次得分 {{ saved.correct }}/{{ saved.total }}（{{ saved.finishedAt }}）
    </p>

    <ol class="quiz__list">
      <li v-for="(q, qi) in questions" :key="qi" class="quiz__q">
        <p class="quiz__stem">{{ qi + 1 }}. {{ q.q }}</p>
        <div class="quiz__options">
          <button
            v-for="(opt, oi) in q.options"
            :key="oi"
            class="quiz__opt"
            :class="stateOf(qi, oi)"
            :disabled="answers[qi] !== undefined"
            @click="pick(qi, oi)"
          >
            <span class="quiz__mark">{{ 'ABCD'[oi] }}</span>
            <span>{{ opt }}</span>
          </button>
        </div>
        <div v-if="answers[qi] !== undefined" class="quiz__explain">
          <span class="quiz__explain-tag">
            {{ answers[qi] === q.answer ? '回答正确' : '回答错误' }}
          </span>
          <p>{{ q.explain }}</p>
        </div>
      </li>
    </ol>

    <footer v-if="finished" class="quiz__foot">
      <span class="quiz__badge" :class="{ 'is-perfect': correctCount === questions.length }">
        {{ correctCount }}/{{ questions.length }}
      </span>
      <span class="quiz__text">
        {{ correctCount === questions.length
          ? '全部答对，这一章的核心判断你已经掌握了。'
          : '错的题目建议回到对应小节再看一遍。' }}
      </span>
      <button class="quiz__redo" @click="redo">重做</button>
    </footer>
  </div>
</template>

<style scoped>
.quiz {
  padding: 18px 20px 16px;
  border: 1px solid var(--ac-border);
  border-radius: var(--ac-radius-lg);
  background: var(--ac-bg-soft);
}

.quiz__head {
  display: flex;
  align-items: center;
  gap: 9px;
}

.quiz__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: var(--ac-radius-xs);
  color: #f59e0b;
  background: rgba(251, 191, 36, 0.14);
}

.quiz__title {
  margin: 0;
  font-size: 15.5px;
  font-weight: 700;
  border: none;
  padding: 0;
}

.quiz__score {
  margin-left: auto;
  font-size: 12.5px;
  color: var(--vp-c-text-3);
}

.quiz__saved {
  margin: 8px 0 0;
  font-size: 12.5px;
  color: var(--vp-c-text-3);
}

.quiz__list {
  list-style: none;
  margin: 14px 0 0;
  padding: 0;
  display: grid;
  gap: 16px;
}

.quiz__stem {
  margin: 0 0 8px;
  font-size: 14.5px;
  font-weight: 600;
  line-height: 1.7;
  color: var(--vp-c-text-1);
}

.quiz__options {
  display: grid;
  gap: 6px;
}

.quiz__opt {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  width: 100%;
  padding: 9px 12px;
  border: 1px solid var(--ac-border);
  border-radius: var(--ac-radius-sm);
  background: var(--ac-bg-elev);
  text-align: left;
  font-family: inherit;
  font-size: 14px;
  line-height: 1.65;
  color: var(--vp-c-text-1);
  cursor: pointer;
  transition:
    border-color var(--ac-duration) var(--ac-ease),
    background var(--ac-duration) var(--ac-ease);
}

.quiz__opt:hover:not(:disabled) {
  border-color: var(--vp-c-brand-2);
}

.quiz__opt:disabled {
  cursor: default;
}

.quiz__mark {
  flex: none;
  font-family: var(--ac-font-mono);
  font-size: 12px;
  color: var(--vp-c-text-3);
  padding-top: 2px;
}

.quiz__opt.is-right {
  border-color: transparent;
  background: rgba(52, 211, 153, 0.16);
  color: #047857;
}

.dark .quiz__opt.is-right {
  color: #6ee7b7;
}

.quiz__opt.is-wrong {
  border-color: transparent;
  background: rgba(248, 113, 113, 0.14);
  color: #b91c1c;
}

.dark .quiz__opt.is-wrong {
  color: #fca5a5;
}

.quiz__opt.is-answer {
  border-style: dashed;
  border-color: rgba(52, 211, 153, 0.8);
}

.quiz__explain {
  margin-top: 8px;
  padding: 10px 12px;
  border-left: 3px solid var(--vp-c-brand-1);
  border-radius: var(--ac-radius-xs);
  background: var(--ac-bg-elev);
}

.quiz__explain p {
  margin: 4px 0 0;
  font-size: 13.5px;
  line-height: 1.75;
  color: var(--vp-c-text-2);
}

.quiz__explain-tag {
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}

.quiz__foot {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 18px;
  padding-top: 14px;
  border-top: 1px solid var(--ac-divider);
}

.quiz__badge {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 46px;
  padding: 5px 10px;
  border-radius: var(--ac-radius-pill);
  background: var(--ac-gradient);
  color: #fff;
  font-size: 14px;
  font-weight: 700;
}

.quiz__badge.is-perfect {
  background: linear-gradient(135deg, #34d399, #22d3ee);
}

.quiz__text {
  font-size: 13.5px;
  color: var(--vp-c-text-2);
}

.quiz__redo {
  flex: none;
  margin-left: auto;
  padding: 6px 14px;
  border: 1px solid var(--ac-border-strong);
  border-radius: var(--ac-radius-pill);
  background: transparent;
  color: var(--vp-c-text-2);
  font-family: inherit;
  font-size: 13px;
  cursor: pointer;
  transition: all var(--ac-duration) var(--ac-ease);
}

.quiz__redo:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

@media (max-width: 640px) {
  .quiz__foot {
    flex-wrap: wrap;
  }

  .quiz__redo {
    margin-left: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .quiz__opt,
  .quiz__redo {
    transition: none;
  }
}
</style>

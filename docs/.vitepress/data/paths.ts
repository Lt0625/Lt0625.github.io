/**
 * 学习路径（三阶段）
 *
 * 只存 slug 引用，标题/难度/时长全部从 chapters.ts 读取，避免两处维护。
 * 未来接入用户系统后，这份结构可直接驱动「学习进度」视图。
 */

import { chapterMap } from './chapters'

export interface PathStage {
  id: string
  title: string
  subtitle: string
  /** 完成本阶段后应具备的能力 */
  goal: string
  chapters: string[]
  accent: string
}

export const stages: PathStage[] = [
  {
    id: 'stage-1',
    title: '阶段一 · 认知重建',
    subtitle: '校准预期，建立可复用的基础工作流',
    goal: '不再把 AI 当搜索引擎或银弹，能预判它的行为边界，并有一套稳定的日常操作流程。',
    chapters: [
      'foundations/mental-model',
      'foundations/capability-boundary',
      'prompting/task-spec',
      'tools/landscape',
      'tools/core-loop',
    ],
    accent: '99 102 241',
  },
  {
    id: 'stage-2',
    title: '阶段二 · 稳定产出',
    subtitle: '让产出从"偶尔很好"变成"稳定可用"',
    goal: '用结构化输入与规则文件把方差压下来，并用验证闭环保证交付质量可预期。',
    chapters: [
      'prompting/structured-prompt',
      'prompting/rules-files',
      'prompting/context-management',
      'foundations/token-context',
      'engineering/verification-loop',
      'engineering/ai-code-review',
    ],
    accent: '34 211 238',
  },
  {
    id: 'stage-3',
    title: '阶段三 · 工程化',
    subtitle: '把个人技巧升级为团队能力',
    goal: '将 AI 能力接入真实工程系统：Agent、MCP、CI/CD 与效能度量，形成组织级资产。',
    chapters: [
      'advanced/agent-fundamentals',
      'advanced/mcp',
      'advanced/rag-codebase',
      'engineering/refactor-debug',
      'engineering/cicd',
      'engineering/metrics',
      'projects/cli-tool',
      'projects/pr-review-bot',
      'agent/agent-loop',
      'agent/tool-design',
      'agent/planning',
      'agent/memory-state',
      'agent/multi-agent',
      'agent/guardrails',
    ],
    accent: '52 211 153',
  },
]

/** 阶段内章节（按定义顺序） */
export function stageChapters(stage: PathStage) {
  return stage.chapters
    .map((slug) => chapterMap[slug])
    .filter(Boolean)
}

/** 阶段总时长（分钟） */
export function stageDuration(stage: PathStage): number {
  return stageChapters(stage).reduce((sum, c) => sum + c.duration, 0)
}

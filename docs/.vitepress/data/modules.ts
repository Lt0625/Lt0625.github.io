/**
 * 模块定义（单一数据源）
 *
 * 这里是「模块表」的雏形，未来迁移到全栈时可直接对应数据库 modules 表。
 * 新增模块：在此追加一条，然后创建 docs/<dir>/index.md 即可，导航与首页会自动生成。
 */

export interface ModuleDef {
  /** 模块唯一 id，对应文档目录名 */
  id: string
  /** 模块标题 */
  title: string
  /** 导航栏 / 侧边栏组名（短） */
  short: string
  /** 一句话定位，用于首页卡片 */
  description: string
  /** 图标键，见 ../theme/icons.ts */
  icon: string
  /** 卡片强调色（HSL 三元组，供 CSS 组合透明度） */
  accent: string
  /** 排序 */
  order: number
  /** 文档目录（含前后斜杠） */
  dir: string
  /** 模块学习目标，展示在模块首页 */
  goals: string[]
}

export const modules: ModuleDef[] = [
  {
    id: 'foundations',
    title: '基础认知',
    short: '基础认知',
    description: '建立对大模型能力的正确预期：它到底在做什么、擅长什么、会在哪里翻车。',
    icon: 'compass',
    accent: '99 102 241',
    order: 1,
    dir: '/foundations/',
    goals: [
      '建立可用的 LLM 心智模型，能预判模型行为',
      '识别六类典型失败模式并知道触发条件',
      '理解 Token 与上下文预算对产出的实际影响',
      '能按任务类型与成本约束挑选合适的模型',
    ],
  },
  {
    id: 'prompting',
    title: '提示词与上下文工程',
    short: '提示词工程',
    description: '把模糊需求变成模型可执行的结构化输入，并用规则文件固化团队规范。',
    icon: 'terminal',
    accent: '34 211 238',
    order: 2,
    dir: '/prompting/',
    goals: [
      '写出信息完整的任务规格书，而不是零散指令',
      '掌握结构化 Prompt 的通用骨架与可复用模板',
      '用规则文件让 AI 稳定遵守团队约定',
      '控制上下文：喂什么、不喂什么、什么时候清空',
    ],
  },
  {
    id: 'tools',
    title: '工具实操',
    short: '工具实操',
    description: 'Cursor、Claude Code、CodeBuddy 的能力对照，以及跨工具通用的操作闭环。',
    icon: 'tools',
    accent: '56 189 248',
    order: 3,
    dir: '/tools/',
    goals: [
      '理解三类工具形态的能力边界与适用场景',
      '掌握「规划 → 执行 → 验证」的通用操作闭环',
      '能用同一套方法论快速迁移到新工具',
    ],
  },
  {
    id: 'advanced',
    title: '进阶工程',
    short: '进阶工程',
    description: 'Agent、MCP、RAG、工作流自动化与多智能体协作，把 AI 接入真实工程系统。',
    icon: 'cpu',
    accent: '129 140 248',
    order: 4,
    dir: '/advanced/',
    goals: [
      '理解 Agent 的感知—规划—行动循环与失控点',
      '用 MCP 把内部系统安全地暴露给模型',
      '为代码库建立可用的检索增强方案',
      '在多智能体协作中控制成本与一致性',
    ],
  },
  {
    id: 'engineering',
    title: '工程闭环',
    short: '工程闭环',
    description: '测试、代码审查、重构、调试与 CI/CD 集成，让 AI 产出达到可交付标准。',
    icon: 'shield',
    accent: '52 211 153',
    order: 5,
    dir: '/engineering/',
    goals: [
      '建立自动化的验证闭环，拒绝"看起来对"的代码',
      '把 AI 代码审查接入团队流程而不制造噪音',
      '安全地让 AI 参与重构与疑难调试',
      '把 AI 能力固化进 CI/CD 与团队度量体系',
    ],
  },
  {
    id: 'projects',
    title: '实战项目',
    short: '实战项目',
    description: '从 0 到 1 的完整案例：完整 Spec、关键 Prompt、踩坑与修正、验证复盘。',
    icon: 'rocket',
    accent: '251 191 36',
    order: 6,
    dir: '/projects/',
    goals: [
      '看懂一个真实任务从需求到交付的完整过程',
      '掌握大任务的切片策略与回滚设计',
      '把案例中的 Prompt 与流程迁移到自己的项目',
      '建立对「AI 能做到的边界」的真实体感',
    ],
  },
  {
    id: 'team',
    title: '团队与组织落地',
    short: '团队与组织',
    description: '把个人会用 AI 编程，变成团队能稳定、合规、可治理地用 AI 编程：规范、角色、推广、合规、知识沉淀与风险治理。',
    icon: 'layers',
    accent: '168 85 247',
    order: 7,
    dir: '/team/',
    goals: [
      '制定团队可执行的 AI 编码规范，并沉淀进规则文件',
      '明确人负责什么、AI 负责什么，避免责任真空',
      '设计可落地的推广路径，让团队平滑上手',
      '划出组织层面的安全合规红线并落到流程',
      '建立 Prompt 与模板的知识仓库，避免重复造轮子',
      '建立风险治理与责任归属机制，让事故可追溯',
    ],
  },
  {
    id: 'agent',
    title: 'Agent 工程',
    short: 'Agent 工程',
    description: '从写 Prompt 到造会自己干活的 Agent：循环、工具设计、规划分解、记忆状态、多智能体与护栏。',
    icon: 'workflow',
    accent: '236 72 153',
    order: 8,
    dir: '/agent/',
    goals: [
      '理解 Agent 的「感知—决策—行动—观察」循环与典型失控点',
      '设计 Agent 能可靠调用的工具与函数接口',
      '把模糊目标分解成可验证、可回滚的步骤',
      '管理 Agent 的短期与长期记忆，避免状态丢失或被污染',
      '用多智能体分工处理复杂任务并控制成本',
      '给 Agent 加护栏与人在回路，控制权限与风险',
    ],
  },
]

export const moduleMap: Record<string, ModuleDef> = Object.fromEntries(
  modules.map((m) => [m.id, m])
)

export function getModule(id: string): ModuleDef {
  const m = moduleMap[id]
  if (!m) throw new Error(`[data/modules] 未定义的模块 id: ${id}`)
  return m
}

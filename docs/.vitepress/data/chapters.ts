/**
 * 章节元数据（单一数据源 / SSOT）
 *
 * 侧边栏、首页卡片、路线图、最近更新全部由这份数据生成，
 * 因此新增章节时「只改这里 + 新建 md」即可，不会出现死链或与正文脱节。
 *
 * 字段说明：
 *  - slug       : 相对 docs 的路径（不含 .md），同时是未来数据库的主键
 *  - moduleId   : 所属模块 id，见 modules.ts
 *  - order      : 模块内排序
 *  - difficulty : 1 入门 / 2 进阶 / 3 高阶
 *  - duration   : 预计阅读时长（分钟）
 *  - status     : published 已发布正文 / draft 仅大纲占位
 *  - deps       : 前置章节 slug，用于路线图与章节页展示
 *  - updatedAt  : 最后更新日期，驱动「最近更新」
 */

export type Difficulty = 1 | 2 | 3
export type ChapterStatus = 'published' | 'draft'

export interface ChapterDef {
  slug: string
  moduleId: string
  order: number
  title: string
  summary: string
  difficulty: Difficulty
  duration: number
  status: ChapterStatus
  updatedAt: string
  deps?: string[]
  tags?: string[]
}

export const chapters: ChapterDef[] = [
  // ========================= 基础认知 =========================
  {
    slug: 'foundations/mental-model',
    moduleId: 'foundations',
    order: 1,
    title: 'LLM 心智模型：它到底在做什么',
    summary: '用「下一个 Token 预测 + 上下文条件化」解释你遇到的绝大多数模型行为。',
    difficulty: 1,
    duration: 18,
    status: 'published',
    updatedAt: '2026-08-29',
    tags: ['原理'],
  },
  {
    slug: 'foundations/capability-boundary',
    moduleId: 'foundations',
    order: 2,
    title: '能力边界与六类失败模式',
    summary: '模型不会"不会"，它只是概率性地错。识别六类高频失败模式及其触发条件。',
    difficulty: 1,
    duration: 22,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['foundations/mental-model'],
    tags: ['边界'],
  },
  {
    slug: 'foundations/token-context',
    moduleId: 'foundations',
    order: 3,
    title: 'Token 与上下文预算',
    summary: '把上下文当成稀缺预算：成本、注意力稀释与长上下文的真实表现。',
    difficulty: 2,
    duration: 20,
    status: 'published',
    updatedAt: '2026-08-29',
    tags: ['成本', '上下文'],
  },
  {
    slug: 'foundations/model-selection',
    moduleId: 'foundations',
    order: 4,
    title: '模型选型与成本权衡',
    summary: '按任务类型选模型，用分层路由把成本压下来而不明显掉点。',
    difficulty: 2,
    duration: 18,
    status: 'published',
    updatedAt: '2026-08-29',
    tags: ['选型', '成本'],
  },
  {
    slug: 'foundations/security-privacy',
    moduleId: 'foundations',
    order: 5,
    title: '代码与数据安全边界',
    summary: '什么能发给云端模型、什么必须留在本地，以及合规红线清单。',
    difficulty: 2,
    duration: 16,
    status: 'published',
    updatedAt: '2026-08-29',
    tags: ['安全', '合规'],
  },

  // ==================== 提示词与上下文工程 ====================
  {
    slug: 'prompting/task-spec',
    moduleId: 'prompting',
    order: 1,
    title: '任务规格书：把需求说清楚',
    summary: 'AI 产出差的头号原因不是模型弱，而是输入信息不完整。用 Spec 模板解决。',
    difficulty: 1,
    duration: 24,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['foundations/capability-boundary'],
    tags: ['Spec'],
  },
  {
    slug: 'prompting/structured-prompt',
    moduleId: 'prompting',
    order: 2,
    title: '结构化 Prompt：可复用的骨架',
    summary: '角色、上下文、任务、约束、输出格式、示例——六段式骨架与变体。',
    difficulty: 2,
    duration: 26,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['prompting/task-spec'],
    tags: ['Prompt', '模板'],
  },
  {
    slug: 'prompting/rules-files',
    moduleId: 'prompting',
    order: 3,
    title: '规则文件：让 AI 稳定遵守团队规范',
    summary: '把约定写进 Rules / AGENTS.md，而不是每次对话重复一遍。',
    difficulty: 2,
    duration: 22,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['prompting/structured-prompt'],
    tags: ['规范'],
  },
  {
    slug: 'prompting/context-management',
    moduleId: 'prompting',
    order: 4,
    title: '上下文管理：喂什么，不喂什么',
    summary: '最小充分上下文原则、文件引用策略与何时该开新会话。',
    difficulty: 2,
    duration: 20,
    status: 'published',
    updatedAt: '2026-08-29',
    tags: ['上下文', '测试'],
  },
  {
    slug: 'prompting/iteration',
    moduleId: 'prompting',
    order: 5,
    title: '迭代对话：纠错与收敛技巧',
    summary: '当 AI 跑偏时，如何一次纠到位，而不是在错误方向上越聊越远。',
    difficulty: 2,
    duration: 18,
    status: 'published',
    updatedAt: '2026-08-29',
    tags: ['Prompt', '评测'],
  },

  // ======================== 工具实操 ========================
  {
    slug: 'tools/landscape',
    moduleId: 'tools',
    order: 1,
    title: '工具全景与选型',
    summary: '补全型、对话型、Agent 型三类形态的能力边界，以及如何组合使用。',
    difficulty: 1,
    duration: 20,
    status: 'published',
    updatedAt: '2026-08-29',
    tags: ['选型'],
  },
  {
    slug: 'tools/core-loop',
    moduleId: 'tools',
    order: 2,
    title: '通用操作闭环：规划 → 执行 → 验证',
    summary: '一套跨工具通用的工作流，换工具时不用重新学一遍。',
    difficulty: 2,
    duration: 28,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['tools/landscape', 'prompting/task-spec'],
    tags: ['工作流'],
  },
  {
    slug: 'tools/cursor',
    moduleId: 'tools',
    order: 3,
    title: 'Cursor 实战技巧',
    summary: 'Composer / Chat / Cmd+K 的分工，Rules、Notepads 与多文件改动的正确姿势。',
    difficulty: 2,
    duration: 24,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['tools/core-loop'],
    tags: ['选型'],
  },
  {
    slug: 'tools/claude-code',
    moduleId: 'tools',
    order: 4,
    title: 'Claude Code 实战技巧',
    summary: 'CLAUDE.md、斜杠命令、Hooks 与子代理，把终端 Agent 用到极致。',
    difficulty: 3,
    duration: 26,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['tools/core-loop'],
    tags: ['选型'],
  },
  {
    slug: 'tools/codebuddy',
    moduleId: 'tools',
    order: 5,
    title: 'CodeBuddy 实战技巧',
    summary: 'Craft 模式、规格驱动开发与国内生态集成的使用要点。',
    difficulty: 2,
    duration: 22,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['tools/core-loop'],
    tags: ['选型'],
  },

  // ======================== 进阶工程 ========================
  {
    slug: 'advanced/agent-fundamentals',
    moduleId: 'advanced',
    order: 1,
    title: 'Agent 基本原理',
    summary: '感知—规划—行动循环、工具调用机制，以及 Agent 失控的四个典型位置。',
    difficulty: 2,
    duration: 30,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['tools/core-loop'],
    tags: ['Agent', '原理'],
  },
  {
    slug: 'advanced/mcp',
    moduleId: 'advanced',
    order: 2,
    title: 'MCP：把系统安全地交给模型',
    summary: 'MCP 的三种能力（工具/资源/提示）、接入方式与最小权限设计。',
    difficulty: 3,
    duration: 28,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['advanced/agent-fundamentals'],
    tags: ['MCP', '集成'],
  },
  {
    slug: 'advanced/rag-codebase',
    moduleId: 'advanced',
    order: 3,
    title: '代码库 RAG 与索引策略',
    summary: '语义检索在代码场景为什么常常失效，以及更有效的混合检索方案。',
    difficulty: 3,
    duration: 26,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['advanced/agent-fundamentals'],
    tags: ['RAG'],
  },
  {
    slug: 'advanced/workflow-automation',
    moduleId: 'advanced',
    order: 4,
    title: '工作流与自动化编排',
    summary: '把重复性工程任务固化成可复跑的工作流，含幂等与失败重试设计。',
    difficulty: 3,
    duration: 24,
    status: 'published',
    updatedAt: '2026-08-29',
    tags: ['工作流', '编排'],
  },
  {
    slug: 'advanced/multi-agent',
    moduleId: 'advanced',
    order: 5,
    title: '多智能体协作',
    summary: '何时真的需要多智能体、任务拆分粒度与一致性保障。',
    difficulty: 3,
    duration: 26,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['advanced/agent-fundamentals'],
    tags: ['多智能体'],
  },

  // ======================== 工程闭环 ========================
  {
    slug: 'engineering/verification-loop',
    moduleId: 'engineering',
    order: 1,
    title: '验证闭环：拒绝"看起来对"的代码',
    summary: '把测试、类型检查与运行验证前置为 AI 的默认约束，而不是事后补救。',
    difficulty: 2,
    duration: 28,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['tools/core-loop'],
    tags: ['验证', '测试'],
  },
  {
    slug: 'engineering/ai-code-review',
    moduleId: 'engineering',
    order: 2,
    title: 'AI 代码审查的正确姿势',
    summary: '让 AI 找到真问题而不是挑格式毛病：分层审查清单与噪音控制。',
    difficulty: 2,
    duration: 26,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['engineering/verification-loop'],
    tags: ['审查'],
  },
  {
    slug: 'engineering/refactor-debug',
    moduleId: 'engineering',
    order: 3,
    title: 'AI 辅助重构与调试',
    summary: '大范围重构的切片策略，以及让 AI 定位疑难 Bug 的证据驱动法。',
    difficulty: 3,
    duration: 26,
    status: 'published',
    updatedAt: '2026-08-29',
    tags: ['重构'],
  },
  {
    slug: 'engineering/cicd',
    moduleId: 'engineering',
    order: 4,
    title: 'AI 与 CI/CD 集成',
    summary: '在流水线中嵌入 AI 检查：门禁设计、成本控制与失败兜底。',
    difficulty: 3,
    duration: 22,
    status: 'published',
    updatedAt: '2026-08-29',
    tags: ['CI/CD'],
  },
  {
    slug: 'engineering/metrics',
    moduleId: 'engineering',
    order: 5,
    title: '效能度量与团队落地',
    summary: '别用代码行数衡量 AI 收益：可观测指标设计与团队推广路径。',
    difficulty: 3,
    duration: 20,
    status: 'published',
    updatedAt: '2026-08-29',
    tags: ['治理', '团队'],
  },

  // ======================== 实战项目 ========================
  {
    slug: 'projects/cli-tool',
    moduleId: 'projects',
    order: 1,
    title: '案例：从 0 构建 CLI 工具',
    summary: '完整走一遍 Spec → 切片实现 → 测试 → 打包发布的 AI 协作流程。',
    difficulty: 2,
    duration: 34,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['tools/core-loop', 'engineering/verification-loop'],
    tags: ['实战', 'Spec'],
  },
  {
    slug: 'projects/legacy-tests',
    moduleId: 'projects',
    order: 2,
    title: '案例：给遗留项目补测试与类型',
    summary: '没有测试的代码库如何安全改造：表征测试锁定行为，再小步重构。',
    difficulty: 3,
    duration: 32,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['engineering/verification-loop'],
    tags: ['实战', '重构', '测试'],
  },
  {
    slug: 'projects/docs-qa-bot',
    moduleId: 'projects',
    order: 3,
    title: '案例：内部文档问答机器人',
    summary: '用 RAG + MCP 搭建问答服务，重点在权限边界与答案可溯源。',
    difficulty: 3,
    duration: 36,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['advanced/rag-codebase', 'advanced/mcp'],
    tags: ['实战', 'RAG', 'MCP'],
  },
  {
    slug: 'projects/pr-review-bot',
    moduleId: 'projects',
    order: 4,
    title: '案例：PR 自动审查工作流',
    summary: '把 AI 审查接进流水线：触发条件、噪音控制、降级与留痕。',
    difficulty: 3,
    duration: 30,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['engineering/ai-code-review', 'engineering/cicd'],
    tags: ['实战', 'CI/CD', '审查'],
  },
  {
    slug: 'projects/multi-file-refactor',
    moduleId: 'projects',
    order: 5,
    title: '案例：跨文件重构实战',
    summary: '大范围改动的切片顺序、回滚策略与回归验证（含失败复盘）。',
    difficulty: 3,
    duration: 28,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['engineering/refactor-debug'],
    tags: ['实战', '重构'],
  },

  // ======================== 团队与组织落地 ========================
  {
    slug: 'team/coding-standards',
    moduleId: 'team',
    order: 1,
    title: '团队 AI 编码规范与规则治理',
    summary: '把「个人要好用 AI」变成「团队稳定用好 AI」：规范三层结构与规则文件治理。',
    difficulty: 2,
    duration: 22,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['tools/core-loop'],
    tags: ['团队', '规范', '治理'],
  },
  {
    slug: 'team/human-ai-roles',
    moduleId: 'team',
    order: 2,
    title: '人-AI 协作的角色边界',
    summary: '明确哪些决策必须由人拍板、哪些可交给 AI，避免责任真空与过度授权。',
    difficulty: 2,
    duration: 20,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['team/coding-standards'],
    tags: ['团队', '角色'],
  },
  {
    slug: 'team/rollout-training',
    moduleId: 'team',
    order: 3,
    title: '推广落地路径与内部培训',
    summary: '设计一条让团队平滑上手而非硬推的推广路径，含阶段、度量与常见阻力。',
    difficulty: 2,
    duration: 20,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['team/human-ai-roles'],
    tags: ['团队'],
  },
  {
    slug: 'team/compliance-redlines',
    moduleId: 'team',
    order: 4,
    title: '安全合规红线（组织层面）',
    summary: '从组织视角划出数据、知识产权、审批三类红线，并落到流程与规则文件。',
    difficulty: 3,
    duration: 22,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['foundations/security-privacy', 'team/coding-standards'],
    tags: ['团队', '合规', '安全'],
  },
  {
    slug: 'team/knowledge-repo',
    moduleId: 'team',
    order: 5,
    title: '知识沉淀：Prompt 与模板仓库',
    summary: '把散落在个人聊天里的有效 Prompt 沉淀成团队可检索、可复用的仓库。',
    difficulty: 2,
    duration: 20,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['prompting/rules-files', 'team/coding-standards'],
    tags: ['团队', '模板'],
  },
  {
    slug: 'team/risk-governance',
    moduleId: 'team',
    order: 6,
    title: '风险治理与责任归属',
    summary: '建立 AI 产出的风险分级、审批链路与责任归属，让事故可定位可复盘。',
    difficulty: 3,
    duration: 22,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['team/human-ai-roles', 'team/compliance-redlines'],
    tags: ['团队', '治理'],
  },

  // ======================== 基础认知（深化） ========================
  {
    slug: 'foundations/context-compression',
    moduleId: 'foundations',
    order: 6,
    title: '上下文压缩与长文档处理',
    summary: '当上下文超过窗口或开始稀释注意力时，如何压缩、分段与按需取，而不是越堆越多。',
    difficulty: 2,
    duration: 18,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['foundations/token-context'],
    tags: ['上下文'],
  },
  {
    slug: 'foundations/reasoning-models',
    moduleId: 'foundations',
    order: 7,
    title: '推理模型与显式思维链',
    summary: '推理模型（o 系列等）的适用边界：何时该让它「想」，何时想了反而更慢更贵。',
    difficulty: 2,
    duration: 18,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['foundations/model-selection'],
    tags: ['原理', '成本'],
  },
  {
    slug: 'foundations/multimodal-boundary',
    moduleId: 'foundations',
    order: 8,
    title: '多模态能力边界：图像与截图',
    summary: '图像、截图、图表、UI 它看得懂什么、看不懂什么，以及给图的正确姿势。',
    difficulty: 2,
    duration: 16,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['foundations/mental-model'],
    tags: ['多模态'],
  },
  {
    slug: 'foundations/eval-literacy',
    moduleId: 'foundations',
    order: 9,
    title: '用评测验证「它真的懂」',
    summary: '别凭感觉判断模型行不行，用小规模评测集与对照实验验证能力提升是否真实有效。',
    difficulty: 3,
    duration: 18,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['foundations/capability-boundary'],
    tags: ['评测', '原理'],
  },

  // ======================== 提示词与上下文工程（深化） ========================
  {
    slug: 'prompting/few-shot',
    moduleId: 'prompting',
    order: 6,
    title: '少样本与示例工程',
    summary: '给例子往往比写规则更管用：什么时候该用少样本、示例怎么挑、如何避免例子带偏。',
    difficulty: 2,
    duration: 18,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['prompting/structured-prompt'],
    tags: ['Prompt', '结构化输出'],
  },
  {
    slug: 'prompting/structured-output',
    moduleId: 'prompting',
    order: 7,
    title: '结构化输出：JSON 与函数调用',
    summary: '让模型稳定吐出机器可解析的结果：JSON 约束、函数调用、与解析失败的兜底。',
    difficulty: 2,
    duration: 20,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['prompting/task-spec'],
    tags: ['结构化输出', '函数调用'],
  },
  {
    slug: 'prompting/prompt-eval',
    moduleId: 'prompting',
    order: 8,
    title: '提示词评测与回归',
    summary: '把「Prompt 调优」变成可回归的工程：用基线集防止一次改动退化另一类任务。',
    difficulty: 3,
    duration: 18,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['prompting/structured-prompt', 'foundations/eval-literacy'],
    tags: ['评测', 'Prompt'],
  },
  {
    slug: 'prompting/persona-boundary',
    moduleId: 'prompting',
    order: 9,
    title: '角色与人格设定的边界',
    summary: '「你是世界级专家」到底有没有用、边界在哪，以及人格设定如何正确打开。',
    difficulty: 2,
    duration: 16,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['prompting/task-spec'],
    tags: ['角色', 'Prompt', '边界'],
  },

  // ======================== 工具实操（深化） ========================
  {
    slug: 'tools/context-window',
    moduleId: 'tools',
    order: 6,
    title: '上下文窗口管理与 @ 引用策略',
    summary: '不同工具的上下文窗口怎么用：@ 引用、按需文件读取、何时开新会话，管理好「它现在能看到什么」。',
    difficulty: 2,
    duration: 18,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['tools/core-loop', 'foundations/token-context'],
    tags: ['上下文'],
  },
  {
    slug: 'tools/subagents',
    moduleId: 'tools',
    order: 7,
    title: '子代理与任务委派',
    summary: '把大任务拆给子代理做上下文隔离：什么时候委派、怎么写委派指令、如何收口与校验。',
    difficulty: 3,
    duration: 20,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['tools/core-loop'],
    tags: ['Agent', '安全'],
  },
  {
    slug: 'tools/tool-orchestration',
    moduleId: 'tools',
    order: 8,
    title: '多工具串联编排',
    summary: '把 Cursor / Claude Code / CodeBuddy 等按擅长点串成工作流，而不是死守一款工具。',
    difficulty: 2,
    duration: 18,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['tools/landscape', 'tools/core-loop'],
    tags: ['编排', '工作流', '协作'],
  },
  {
    slug: 'tools/local-models',
    moduleId: 'tools',
    order: 9,
    title: '本地模型与离线场景',
    summary: '何时用本地 / 私有化模型：隐私、成本、延迟的权衡，以及能力天花板的现实预期。',
    difficulty: 2,
    duration: 18,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['foundations/security-privacy', 'foundations/model-selection'],
    tags: ['选型', '评测', '合规'],
  },

  // ======================== 进阶工程（深化） ========================
  {
    slug: 'advanced/offline-eval',
    moduleId: 'advanced',
    order: 6,
    title: '离线评测与基准测试集',
    summary: '把 AI 接进系统前，用离线测试集量化它的能力边界与回归：构建、运行、分维度看。',
    difficulty: 3,
    duration: 24,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['advanced/agent-fundamentals', 'foundations/eval-literacy'],
    tags: ['评测', 'CI/CD'],
  },
  {
    slug: 'advanced/prompt-cache',
    moduleId: 'advanced',
    order: 7,
    title: '提示缓存与成本优化',
    summary: '前缀缓存如何让重复上下文变便宜：哪些内容该放缓存区、如何结构化以最大化命中率。',
    difficulty: 2,
    duration: 18,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['advanced/rag-codebase', 'foundations/token-context'],
    tags: ['成本', '优化'],
  },
  {
    slug: 'advanced/finetune-vs-prompt',
    moduleId: 'advanced',
    order: 8,
    title: '微调与提示词的权衡',
    summary: '什么时候该微调、什么时候提示词就够了：数据、成本、维护、漂移的权衡框架。',
    difficulty: 3,
    duration: 20,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['prompting/structured-prompt', 'advanced/rag-codebase'],
    tags: ['选型', 'Prompt'],
  },
  {
    slug: 'advanced/observability',
    moduleId: 'advanced',
    order: 9,
    title: 'AI 调用可观测性与追踪',
    summary: '生产环境里 AI 调用要记录什么：输入、输出、模型、耗时、成本、失败，才能定位与优化。',
    difficulty: 3,
    duration: 20,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['advanced/agent-fundamentals', 'team/risk-governance'],
    tags: ['可观测', '成本'],
  },

  // ======================== 工程闭环（深化） ========================
  {
    slug: 'engineering/test-strategy',
    moduleId: 'engineering',
    order: 6,
    title: '测试策略体系：单测、集成与快照',
    summary: '让 AI 产出的代码有分层测试护着：单测锁逻辑、集成锁协作、快照锁结构，以及驱动 AI 写出可测代码。',
    difficulty: 2,
    duration: 24,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['engineering/verification-loop'],
    tags: ['测试', '集成'],
  },
  {
    slug: 'engineering/schema-evolution',
    moduleId: 'engineering',
    order: 7,
    title: '数据库迁移与 Schema 演进',
    summary: '让 AI 安全地改数据库：迁移脚本、向后兼容、双写回填、回滚，以及它常踩的迁移坑。',
    difficulty: 3,
    duration: 22,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['engineering/refactor-debug'],
    tags: ['数据库'],
  },
  {
    slug: 'engineering/perf-optimization',
    moduleId: 'engineering',
    order: 8,
    title: '性能分析与 AI 辅助优化',
    summary: '别让 AI 盲猜优化：给画像数据、定位热点、做可测量改动、用基准验证，而非堆「性能技巧」。',
    difficulty: 3,
    duration: 20,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['engineering/verification-loop'],
    tags: ['优化'],
  },
  {
    slug: 'engineering/release-gate',
    moduleId: 'engineering',
    order: 9,
    title: '发布门禁与回滚',
    summary: '把 AI 检查接进发布链路：门禁设计、人工确认点、回滚预案，让「自动发」可控而非裸奔。',
    difficulty: 3,
    duration: 20,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['engineering/cicd'],
    tags: ['CI/CD'],
  },

  // ======================== 实战项目（深化） ========================
  {
    slug: 'projects/browser-extension',
    moduleId: 'projects',
    order: 6,
    title: '案例：浏览器插件从 0 到 1',
    summary: '用 AI 协作从零做一个浏览器插件：需求切片、content script 与权限边界、调试与商店发布。',
    difficulty: 2,
    duration: 30,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['tools/core-loop', 'engineering/verification-loop'],
    tags: ['实战', '前端'],
  },
  {
    slug: 'projects/rest-api',
    moduleId: 'projects',
    order: 7,
    title: '案例：REST API 服务从 0 到 1',
    summary: '用 AI 协作从零搭一个 REST 服务：Spec、分层结构、鉴权、测试与文档，强调可验证交付。',
    difficulty: 2,
    duration: 30,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['tools/core-loop', 'engineering/verification-loop'],
    tags: ['实战'],
  },
  {
    slug: 'projects/etl-pipeline',
    moduleId: 'projects',
    order: 8,
    title: '案例：数据 ETL 管道',
    summary: '用 AI 协作搭一个批处理 ETL：数据源接入、清洗转换、幂等与失败重试、可观测，强调「能重跑」。',
    difficulty: 3,
    duration: 28,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['engineering/verification-loop'],
    tags: ['实战'],
  },
  {
    slug: 'projects/component-library',
    moduleId: 'projects',
    order: 9,
    title: '案例：前端组件库',
    summary: '用 AI 协作从零建一个组件库：design token、无障碍、文档站与版本化，强调一致与可维护。',
    difficulty: 2,
    duration: 28,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['prompting/structured-prompt', 'engineering/verification-loop'],
    tags: ['实战', '前端'],
  },

  // ========================= Agent 工程 =========================
  {
    slug: 'agent/agent-loop',
    moduleId: 'agent',
    order: 1,
    title: 'Agent 循环：让模型自己干活',
    summary: 'Agent 不是一次调用，而是「感知—决策—行动—观察」的循环。理解循环结构与失控点，是写好 Agent 的前提。',
    difficulty: 2,
    duration: 24,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['tools/core-loop', 'advanced/agent-fundamentals'],
    tags: ['Agent'],
  },
  {
    slug: 'agent/tool-design',
    moduleId: 'agent',
    order: 2,
    title: '工具与函数调用设计',
    summary: 'Agent 的能力上限取决于它能调用的工具。设计清晰、幂等、可验证的工具接口，比堆 Prompt 更重要。',
    difficulty: 2,
    duration: 26,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['agent/agent-loop', 'prompting/structured-output'],
    tags: ['Agent', '工具', '函数调用'],
  },
  {
    slug: 'agent/planning',
    moduleId: 'agent',
    order: 3,
    title: '任务规划与分解',
    summary: '把模糊目标拆成可验证、可回滚的步骤，是 Agent 不跑偏的关键。规划不是一次成型，而是边做边修正。',
    difficulty: 2,
    duration: 24,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['agent/agent-loop'],
    tags: ['Agent', '规划'],
  },
  {
    slug: 'agent/memory-state',
    moduleId: 'agent',
    order: 4,
    title: '记忆与状态管理',
    summary: '短期上下文会溢出，长期记忆会污染。分清会话内状态与外部记忆，才能避免 Agent「忘了」或「记错」。',
    difficulty: 3,
    duration: 22,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['agent/agent-loop', 'foundations/token-context'],
    tags: ['Agent', '记忆'],
  },
  {
    slug: 'agent/multi-agent',
    moduleId: 'agent',
    order: 5,
    title: '多智能体协作',
    summary: '复杂任务用角色分工与消息传递拆给多个 Agent。定义好边界与汇聚点，别让一群 Agent 一起跑偏。',
    difficulty: 3,
    duration: 28,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['agent/agent-loop', 'agent/planning'],
    tags: ['Agent', '多智能体', '协作'],
  },
  {
    slug: 'agent/guardrails',
    moduleId: 'agent',
    order: 6,
    title: '护栏与人在回路',
    summary: '自主不等于放任。用最小权限、确认卡点、沙箱与回滚给 Agent 划边界，让它在可控范围内放手干。',
    difficulty: 2,
    duration: 24,
    status: 'published',
    updatedAt: '2026-08-29',
    deps: ['agent/agent-loop', 'engineering/verification-loop'],
    tags: ['Agent', '安全'],
  },
]

/* ============================ 查询工具 ============================ */

export const chapterMap: Record<string, ChapterDef> = Object.fromEntries(
  chapters.map((c) => [c.slug, c])
)

/** 按模块分组并按 order 排序 */
export function chaptersByModule(moduleId: string): ChapterDef[] {
  return chapters
    .filter((c) => c.moduleId === moduleId)
    .sort((a, b) => a.order - b.order)
}

/** 已发布章节（含正文） */
export function publishedChapters(): ChapterDef[] {
  return chapters.filter((c) => c.status === 'published')
}

/** 最近更新：按 updatedAt 倒序 */
export function recentChapters(limit = 6): ChapterDef[] {
  return [...chapters]
    .sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : a.updatedAt > b.updatedAt ? -1 : 0))
    .slice(0, limit)
}

/** 扁平的阅读顺序（模块顺序 → 章节顺序），用于上一页/下一页 */
export function flatChapters(): ChapterDef[] {
  return [...chapters].sort((a, b) => {
    if (a.moduleId === b.moduleId) return a.order - b.order
    return a.moduleId.localeCompare(b.moduleId)
  })
}

export const difficultyLabel: Record<Difficulty, string> = {
  1: '入门',
  2: '进阶',
  3: '高阶',
}

/**
 * 章节链接。
 * 静态托管不保证把 /foo 回退到 /foo.html，因此统一生成带 .html 的链接，
 * 保证任意平台（GitHub Pages / Nginx / 对象存储）都能直接访问。
 * Markdown 正文里的链接由 VitePress 自动处理，无需手动加后缀。
 */
export function chapterLink(slug: string): string {
  return `/${slug}.html`
}

/** 通用页面链接（用于 guide / reference 下的独立页面） */
export function pageLink(path: string): string {
  return path.endsWith('/') ? path : `${path}.html`
}

/** 全站标签聚合：按使用次数降序，同次数按名称排序 */
export function allTags(): { name: string; count: number; slugs: string[] }[] {
  const map = new Map<string, string[]>()
  for (const c of chapters) {
    for (const tag of c.tags ?? []) {
      const list = map.get(tag) ?? []
      list.push(c.slug)
      map.set(tag, list)
    }
  }
  return [...map.entries()]
    .map(([name, slugs]) => ({ name, count: slugs.length, slugs }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
}

/**
 * 相关章节推荐（实时计算，不维护第二份关联表）：
 * 标签交集 ×3 + 同模块 ×2 + deps 命中（前置 ×4 / 后继 ×3）+ 难度相邻 ×1
 */
export function relatedChapters(slug: string, limit = 4): ChapterDef[] {
  const self = chapterMap[slug]
  if (!self) return []

  return chapters
    .filter((c) => c.slug !== slug)
    .map((c) => {
      let score = 0
      score += (c.tags ?? []).filter((t) => (self.tags ?? []).includes(t)).length * 3
      if (c.moduleId === self.moduleId) score += 2
      if (self.deps?.includes(c.slug)) score += 4
      if (c.deps?.includes(slug)) score += 3
      if (Math.abs(c.difficulty - self.difficulty) <= 1) score += 1
      return { chapter: c, score }
    })
    .filter((item) => item.score > 1)
    .sort((a, b) => b.score - a.score || a.chapter.order - b.chapter.order)
    .slice(0, limit)
    .map((item) => item.chapter)
}

/** 由运行时页面路径推导章节 slug（供自动注入的组件使用） */
export function slugFromPath(path: string): string | null {
  const clean = (path || '').split('#')[0].split('?')[0]
  const matched = clean.match(/^\/?(.+?)(?:\.html)?$/)
  if (!matched) return null
  const slug = matched[1].replace(/\/$/, '')
  return slug && chapterMap[slug] ? slug : null
}

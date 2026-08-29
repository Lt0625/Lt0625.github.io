# AI 编程体系课

面向有经验开发者的 AI 编程系统化教程站点。纯静态（VitePress），内容以 Markdown 编写，导航、首页卡片、章节学习工具全部由数据层自动生成。

共 8 大模块 **66 章正文** + 实战项目案例 + 案例库 + 速查区，支持中文搜索、章节自查清单、测验、学习进度统计与标签/目录检索。

## 快速开始

要求 Node >= 18。

```bash
npm install

npm run dev       # 本地开发，默认 http://localhost:5173
npm run build     # 构建静态产物到 docs/.vitepress/dist
npm run preview   # 预览构建产物
```

Windows / PowerShell 下命令相同。若使用 pnpm，把 `npm` 换成 `pnpm` 即可。

## 目录结构

```
.
├── docs/                        # 站点根目录（VitePress srcDir）
│   ├── index.md                 # 首页（layout: home，由自定义组件组成）
│   ├── guide/                   # 使用指南 + 认知转变
│   ├── foundations/             # 模块：基础认知（9 章）
│   ├── prompting/               # 模块：提示词与上下文工程（9 章）
│   ├── tools/                   # 模块：工具实操（9 章）
│   ├── advanced/                # 模块：进阶工程（9 章）
│   ├── engineering/             # 模块：工程闭环（9 章）
│   ├── team/                    # 模块：团队与组织落地（6 章）
│   ├── agent/                   # 模块：Agent 工程（6 章）
│   ├── projects/               # 模块：实战项目（9 个完整案例）
│   ├── cases/                   # 案例库（不计入章节统计）：改写对照 + 失败复盘
│   ├── reference/              # 速查区：速查表 / 术语表 / 模板库 / FAQ / 关于
│   ├── catalog.md               # 全站目录页（按状态/难度/标签筛选）
│   ├── tags.md                  # 标签页（标签云 + 章节聚合）
│   ├── progress.md              # 学习进度统计页
│   ├── public/logo.svg          # 站点 Logo
│   └── .vitepress/
│       ├── config.mts           # 站点配置（导航与侧边栏由数据层生成）
│       ├── data/                # ★ 数据层：内容元数据的单一数据源
│       │   ├── modules.ts       #   模块定义
│       │   ├── chapters.ts      #   章节元数据（66 章）+ 标签/相关推荐推导
│       │   ├── paths.ts         #   三阶段学习路径
│       │   ├── checklists.ts    #   每章核心自查项（底部打卡用）
│       │   ├── quizzes.ts       #   每章测验题（即时判分 + 解析）
│       │   └── misconceptions.ts #   每模块常见误区速查
│       └── theme/
│           ├── index.ts         # 主题入口：注册全局组件
│           ├── icons.ts         # 内联 SVG 图标库
│           ├── styles/          # vars.css（设计 token）+ custom.css（排版）
│           ├── components/      # 首页 / 章节工具 / 标签 / 目录 / 误区 / 搜索
│           └── composables/     # useProgress / useChecklist / useQuiz
└── scripts/
    ├── new-chapter.mjs          # 章节脚手架生成脚本
    ├── verify-content.mjs       # 内容数据校验（md/deps/清单测验/答案分布/标签）
    └── check-search-index.mjs   # 构建后检查 Pagefind 索引，缺失时输出告警
```

## 如何新增一章

**方式一：用脚本**

```bash
npm run new <moduleId> <slug> <标题>

# 示例
npm run new prompting my-chapter 我的章节标题
```

脚本会：

1. 创建 `docs/prompting/my-chapter.md`（含统一结构的骨架）
2. 在 `data/chapters.ts` 对应模块末尾追加条目（自动计算 `order`）
3. 若找不到目标模块，提示手动添加

**方式二：手动两步**

1. 在 `docs/<moduleId>/` 下新建 `.md`
2. 在 `docs/.vitepress/data/chapters.ts` 中追加一条 `ChapterDef`

两种方式都不需要改 `config.mts` —— 侧边栏、首页卡片、模块首页列表、最近更新全部自动生成。

## 如何新增一个模块

1. 在 `data/modules.ts` 追加一条 `ModuleDef`（`id` 与文档目录名一致）
2. 创建 `docs/<id>/index.md`（模块首页），正文里放 `<ModuleChapters module-id="<id>" />`
3. 在 `data/chapters.ts` 追加属于该模块的章节
4. 如需加入学习路径，在 `data/paths.ts` 中把章节 slug 加入对应阶段

## 章节 frontmatter 规范

```yaml
---
title: 章节标题
description: 一句话描述，用于 SEO 与卡片摘要
---
```

章节的**结构化元数据**（难度、时长、状态、更新时间、依赖、标签）维护在 `data/chapters.ts`，不在 frontmatter，避免两处不一致。

正文统一结构：

```text
学习目标 → 核心概念 → 实操步骤 → 反例与坑 → 检查清单 → 小结
```

章节正文顶部放 `<ChapterMeta slug="<模块>/<文件名>" />` 显示元信息条。

章节正文底部会由 `ChapterTools` 自动注入**本章自查清单 + 本章测验**（按路由 slug 取 `data/checklists.ts`、`data/quizzes.ts`，无数据则不渲染），无需在 md 中手写。

## 占位章节

所有占位章节均已补齐为正文；若未来新增 `status: 'draft'` 的章节，使用大纲占位写法：

```markdown
<Callout type="todo" title="本章正在补充中">
要点大纲说明
</Callout>

## 本章要点
## 当前可用的核心结论
## 相关章节
```

模块首页会用虚线卡片标识它们。

## 可用组件

Markdown 中可直接使用（已在 `theme/index.ts` 全局注册）：

| 组件 | 用途 |
| --- | --- |
| `<HomeHero />` | 首页 Hero |
| `<ModuleGrid />` | 八大模块卡片 |
| `<LearningPath compact />` | 三阶段路线图（`compact` 为首页紧凑模式） |
| `<ModuleChapters module-id="foundations" />` | 模块首页章节列表 |
| `<ChapterMeta slug="..." />` | 章节元信息条 + 标记已读 |
| `<Callout type="tip" title="...">` | 提示块（tip / warn / danger / check / note / todo） |
| `<RecentUpdates :limit="6" />` | 最近更新列表 |
| `<ModuleIcon name="compass" />` | 图标（名称见 `theme/icons.ts`） |
| `<Misconceptions module-id="foundations" />` | 模块首页常见误区速查（误区/真相/怎么做） |
| `<TagCloud />` | 标签云（按使用次数分档） |
| `<ChapterTags />` | 章节标签行 |
| `<RelatedChapters />` | 章节底部相关推荐（由 `relatedChapters()` 推导） |
| `<SiteCatalog />` | 全站目录页（筛选 + 关键字过滤） |
| `<ChapterTools />` | 章节底部学习工具容器（自查清单 + 测验，doc-after 自动注入） |
| `<SearchDialog />` | 搜索浮层（`Ctrl+K` 唤起，结果带高亮片段） |

## 部署

构建产物在 `docs/.vitepress/dist`，是纯静态文件，产物为扁平的 `.html` 文件（如 `foundations/mental-model.html`）。

所有内部链接都带 `.html` 后缀，因此**任意静态托管平台可直接部署，无需 URL 重写规则**：

- **GitHub Pages / Vercel / Netlify / EdgeOne Pages / 对象存储**：直接上传 `dist` 目录即可
- **自定义 Nginx**：无需额外配置

**链接规则**（新增组件时请沿用，否则部署后会出现 404）：

- Markdown 正文中的链接由 VitePress 自动补全 `.html` 后缀，直接写 `/foundations/mental-model` 即可
- 侧边栏、模块卡片、路线图等由数据层生成的链接，必须使用 `chapterLink()` / `pageLink()`（`data/chapters.ts`）

> 注：VitePress 1.6 的 `cleanUrls` 不会生成目录式产物（`xxx/index.html`），仅影响部分内部 URL，因此本项目显式关闭了它。

## 升级到全栈的迁移路径

当前是纯静态站，数据结构已按可迁移方式设计：

| 现在 | 未来 |
| --- | --- |
| `data/modules.ts` | `modules` 表 |
| `data/chapters.ts` | `chapters` 表（slug 即主键） |
| `data/paths.ts` | `path_stages` + `stage_chapters` 表 |
| `useProgress`（localStorage） | 服务端进度 API（组件无需改动，替换 load/persist 即可） |
| Markdown 正文 | 可直接被 Next.js 的 MDX 方案复用 |

迁移时组件层几乎不用改，主要工作量在把 `.ts` 数据导入数据库。

## 搜索

搜索使用 **Pagefind**（构建期生成索引，自带中文支持与上下文高亮），由 `npm run build:search` 在 `vitepress build` 之后执行：

- 索引范围由 `theme/index.ts` 的 `markPagefindRegions()` 标注：`data-pagefind-body` 圈定正文与首页，导航 / 侧边栏 / 页脚 / 目录标记 `data-pagefind-ignore`
- `scripts/check-search-index.mjs` 会在构建后检查 `dist/pagefind` 是否生成：Pagefind 原生二进制安装失败等情况下输出**醒目告警但不阻塞构建**——此时产物仍可部署，仅站内搜索不可用，需按告警提示重装 pagefind
- `Ctrl+K` 唤起 `SearchDialog`，结果带高亮片段；索引懒加载，首次打开搜索才 fetch

## 学习进度与数据持久化

- 已读章节、自查清单、测验得分均存于浏览器 `localStorage`（键前缀 `aicoding:`）
- 进度页 `/progress.html` 可查看总进度、分模块进度、测验平均分、自查完成度，并支持导出 JSON / 重置
- 换设备或清缓存会丢失；数据结构已按可迁移方式设计（见下方迁移路径），后续接入账号体系可同步到服务端

## 内容组织

- **标签系统**：标签由 `data/chapters.ts` 的 `tags` 字段聚合（`allTags()`），无第二份维护；标签页 `/tags.html` 按标签聚合章节
- **相关推荐**：`relatedChapters(slug)` 实时计算（标签交集 + 同模块 + 依赖 + 难度相邻），章节底部自动展示
- **全站目录**：`/catalog.html` 一页浏览全部章节，支持按状态 / 难度 / 标签筛选与关键字过滤
- **案例库 / 实战项目 / FAQ**：作为独立目录在 `nav` 与 `sidebar` 手工配置，不计入章节统计

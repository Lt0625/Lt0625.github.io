---
title: 案例：前端组件库
description: 用 AI 协作从零建一个组件库：设计 token、无障碍、文档站与版本化，强调一致与可维护。
---

# 案例：前端组件库

组件库看似「写一堆 UI」，难点在一致性、无障碍与长期维护。这一案例讲怎么用 AI 把组件库做成可演进的资产，而非一堆散组件。

<ChapterMeta slug="projects/component-library" />

## 学习目标

通过这个案例你会看到：

- 一个组件库如何按「token / 基础组件 / 复合组件 / 文档」切片
- AI 在无障碍与一致性上常见的偷工，以及如何约束
- 怎么用 Storybook 与版本化让库可维护

## 任务背景

需求：为团队建一个内部组件库，含 Button / Input / Modal / Table，风格统一、可访问。

技术栈：React + TypeScript + Storybook。

### 完整 Spec（第一版）

```markdown
## 任务
实现组件库：Button / Input / Modal / Table，统一风格且可访问

## 现状
空仓库

## 要求
1. 所有视觉变量来自 design token（颜色 / 间距 / 圆角），组件不直接写硬编码值
2. 每个组件支持键盘操作与 ARIA 角色
3. Modal 管理焦点与 Esc 关闭，背景不可聚焦
4. 每个组件有 Storybook 故事覆盖主要状态
5. 导出类型完整，Prop 有默认值与文档

## 约束
- 不在组件里硬编码颜色 / 间距
- 不破坏原生语义（如用 div 伪装 button）
- 不省略加载 / 禁用 / 错误状态

## 验收
- [ ] 全库主题切换只改 token 即生效
- [ ] 键盘可操作所有交互组件
- [ ] 每个组件有 Storybook 故事
- [ ] 类型导出完整，Prop 有文档
```

## 切片与执行

1. **design token（CSS 变量 / TS 常量）**
2. **基础组件（Button / Input）**
3. **复合组件（Modal / Table）**
4. **无障碍与状态覆盖**
5. **Storybook 与类型文档**

## 踩坑与修正

**坑 1：组件硬编码颜色**
它直接写 `#3b82f6`，主题切换失效。修正：约束「只用 token」，回顾全库替换。

**坑 2：div 伪装 button**
为样式用 div 加 onClick，键盘无法触发。修正：用原生 button，样式另做。

**坑 3：Modal 焦点泄漏**
打开后 Tab 还能进背景。修正：加焦点陷阱与 Esc 关闭、背景 inert。

## 验证复盘

- 切主题确认只改 token 全库生效
- 纯键盘走一遍所有交互组件
- 跑 Storybook 看主要状态齐全

<Callout type="warn" title="一致性靠 token 不靠约定">
「记得用统一色」会烂。把变量收口到 token，组件只能引用，一致性才不会被时间侵蚀。
</Callout>

## 检查清单

- [ ] 组件库按 token / 基础 / 复合 / 文档切片
- [ ] 视觉变量全部来自 design token，无硬编码
- [ ] 交互组件键盘可达且带正确 ARIA
- [ ] 每个组件有 Storybook 故事与完整类型文档

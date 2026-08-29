---
title: 案例：浏览器插件从 0 到 1
description: 用 AI 协作从零做一个浏览器插件：需求切片、content script 与权限边界、调试与商店发布。
---

# 案例：浏览器插件从 0 到 1

插件是「小而完整」的好练手：涉及权限模型、content script 与页面隔离、跨域，还要过商店审核。这一案例走一遍 AI 协作的完整链路。

<ChapterMeta slug="projects/browser-extension" />

## 学习目标

通过这个案例你会看到：

- 一个浏览器插件如何被切成「配置 / 后台 / 注入 / 弹窗」可验证切片
- AI 在权限与隔离上会犯什么错，以及怎么约束
- 怎么用最小权限原则避免商店被打回

## 任务背景

需求：做一个「选中网页文字一键翻译并润色」的插件，支持快捷键触发，结果在侧边栏显示。

技术栈：原生 Manifest V3 + 一个翻译 API。

### 完整 Spec（第一版）

```markdown
## 任务
实现浏览器插件：选中文字 → 快捷键 → 调翻译 API → 侧边栏展示润色结果

## 现状
空项目，仅 manifest.json 占位

## 要求
1. 用 Manifest V3，权限只申请 host_permissions 必要的域名
2. content script 只负责取选中文本，不发网络请求
3. 网络请求只能在 background service worker 发起（隔离密钥）
4. 侧边栏用 sidePanel，展示原文 / 译文 / 润色三栏
5. 翻译密钥存在 background，绝不进 content script 或前端代码

## 约束
- 不申请 `<all_urls>`，只申请用户配置的目标域名
- 不读取无关页面数据
- 错误要有用户可见提示，不静默失败

## 验收
- [ ] 选中文字按快捷键，侧边栏出三栏结果
- [ ] 网络请求只来自 background（DevTools 可验证）
- [ ] 权限申请不含 `<all_urls>`
- [ ] 失败有提示
```

## 切片与执行

1. **manifest 与权限**（先定最小权限，避免返工）
2. **background service worker**（持有密钥、发请求）
3. **content script**（只取选中文本，消息传给 background）
4. **sidePanel 三栏 UI**
5. **快捷键与错误提示**

每片用 `npm run build` 加载到浏览器校验。

## 踩坑与修正

**坑 1：content script 直接发请求**
它图省事在 content script 里调翻译 API，密钥会进页面上下文。
修正：约束「网络请求只在 background」，content script 只做消息中转。

**坑 2：申请 `<all_urls>`**
首次提交商店被打回。修正：权限收窄到用户配置域名，并在弹窗里让用户填。

**坑 3：静默失败**
API 报错时侧边栏空白。修正：加统一错误提示分支。

## 验证复盘

- 用 DevTools 的 Network 面板确认请求只来自 background
- `chrome://extensions` 里看权限声明，确认无 `<all_urls>`
- 断网场景验证错误提示可见

<Callout type="tip" title="权限是 Spec 的一部分">
插件的权限声明要写进验收，AI 才不会因为「方便」就申请过宽。最小权限既是安全也是过审。
</Callout>

## 检查清单

- [ ] 插件按配置 / 后台 / 注入 / 弹窗切成可验证切片
- [ ] 网络请求只在 background，密钥不进页面上下文
- [ ] 权限最小化，不含 `<all_urls>`
- [ ] 失败有用户可见提示，不过审被打回

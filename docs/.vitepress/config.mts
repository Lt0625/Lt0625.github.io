import { defineConfig } from 'vitepress'
import { modules } from './data/modules'
import { chaptersByModule, publishedChapters, chapterLink, pageLink } from './data/chapters'

const SITE_TITLE = 'AI 编程体系课'
const SITE_DESC =
  '面向有经验开发者的 AI 编程系统化教程：工具无关的底层方法论 + 可落地的工程实践。'

/**
 * 侧边栏完全由数据层生成：新增章节只需在 data/chapters.ts 追加一条并建 md，
 * 不会出现手写 sidebar 导致的死链或与正文脱节。
 */
const sidebar = modules.map((m) => ({
  text: m.short,
  collapsed: false,
  items: [
    { text: '模块总览', link: m.dir },
    ...chaptersByModule(m.id).map((c) => ({
      text: c.title,
      link: chapterLink(c.slug),
    })),
  ],
}))

/** 案例库侧边栏（案例不进 chapters 统计，因此手工配置） */
const casesSidebar = [
  {
    text: '案例库',
    collapsed: false,
    items: [
      { text: '案例库总览', link: '/cases/' },
      { text: 'Prompt 改写对照', link: pageLink('/cases/prompt-rewrites') },
      { text: '失败案例复盘', link: pageLink('/cases/failure-postmortems') },
    ],
  },
]

/** 工具页侧边栏（全站目录 / 标签 / 学习进度） */
const toolsSidebar = [
  {
    text: '浏览与检索',
    collapsed: false,
    items: [
      { text: '全站目录', link: pageLink('/catalog') },
      { text: '标签浏览', link: pageLink('/tags') },
      { text: '学习进度', link: pageLink('/progress') },
    ],
  },
  {
    text: '速查区',
    collapsed: false,
    items: [
      { text: '速查区总览', link: '/reference/' },
      { text: 'Prompt 与规则速查', link: pageLink('/reference/cheat-sheet') },
      { text: '术语表', link: pageLink('/reference/glossary') },
      { text: '模板库', link: pageLink('/reference/templates') },
      { text: 'FAQ', link: pageLink('/reference/faq') },
      { text: '关于本站', link: pageLink('/reference/about') },
    ],
  },
  ...casesSidebar,
]

export default defineConfig({
  lang: 'zh-CN',
  title: SITE_TITLE,
  description: SITE_DESC,
  // 说明：VitePress 1.6 的 cleanUrls 不会生成目录式产物，
  // 因此关闭它，改由数据层统一生成 .html 链接（见 data/chapters.ts），
  // 保证在任意静态托管平台都不会出现 404。
  cleanUrls: false,
  lastUpdated: false,
  appearance: 'dark',
  srcDir: '.',
  srcExclude: ['**/README.md'],

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#0b0f1a' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: SITE_TITLE }],
    ['meta', { property: 'og:description', content: SITE_DESC }],
    ['meta', { property: 'og:image', content: '/og-image.png' }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: '/og-image.png' }],
  ],

  themeConfig: {
    logo: '/logo.svg',

    nav: [
      { text: '开始学习', link: '/guide/', activeMatch: '/guide/' },
      {
        text: '知识模块',
        items: modules.map((m) => ({
          text: `${m.title}（${chaptersByModule(m.id).length}）`,
          link: m.dir,
          activeMatch: m.dir,
        })),
      },
      {
        text: '实战案例',
        items: [
          { text: '案例库总览', link: '/cases/', activeMatch: '/cases/' },
          {
            text: 'Prompt 改写对照',
            link: pageLink('/cases/prompt-rewrites'),
            activeMatch: '/cases/prompt-rewrites',
          },
          {
            text: '失败案例复盘',
            link: pageLink('/cases/failure-postmortems'),
            activeMatch: '/cases/failure-postmortems',
          },
        ],
      },
      {
        text: '工具箱',
        items: [
          { text: '全站目录', link: pageLink('/catalog'), activeMatch: '/catalog' },
          { text: '标签浏览', link: pageLink('/tags'), activeMatch: '/tags' },
          { text: '学习进度', link: pageLink('/progress'), activeMatch: '/progress' },
          { text: '速查区', link: '/reference/', activeMatch: '/reference/' },
          { text: 'FAQ', link: pageLink('/reference/faq'), activeMatch: '/reference/faq' },
        ],
      },
    ],

    sidebar: {
      '/guide/': [
        {
          text: '使用指南',
          collapsed: false,
          items: [
            { text: '如何使用本站', link: '/guide/' },
            { text: '认知转变：从写代码到定义问题', link: pageLink('/guide/mindshift') },
          ],
        },
        ...sidebar,
      ],
      '/reference/': [
        {
          text: '速查区',
          collapsed: false,
          items: [
            { text: '速查区总览', link: '/reference/' },
            { text: 'Prompt 与规则速查', link: pageLink('/reference/cheat-sheet') },
            { text: '术语表', link: pageLink('/reference/glossary') },
            { text: '模板库', link: pageLink('/reference/templates') },
            { text: 'FAQ', link: pageLink('/reference/faq') },
            { text: '关于本站', link: pageLink('/reference/about') },
          ],
        },
      ],
      '/cases/': casesSidebar,
      '/catalog': toolsSidebar,
      '/tags': toolsSidebar,
      '/progress': toolsSidebar,
      ...Object.fromEntries(modules.map((m) => [m.dir, sidebar])),
    },

    outline: {
      level: [2, 3],
      label: '本页目录',
    },

    docFooter: {
      prev: '上一章',
      next: '下一章',
    },

    lastUpdatedText: '最后更新',

    // 搜索使用 Pagefind（构建后由 npm run build:search 生成索引），
    // UI 为自定义组件 SearchDialog（见 theme/components/SearchDialog.vue），
    // 通过 nav-bar-content-after 插槽注入，索引范围由 theme/index.ts 标注。
    search: undefined,

    footer: {
      message: `已发布 ${publishedChapters().length} 章 · 内容基于 CC BY-NC-SA 4.0 协议共享`,
      copyright: 'AI 编程体系课 · 工具中立的方法论，工程可验证的实践',
    },

    editLink: undefined,

    socialLinks: [],
  },

  markdown: {
    lineNumbers: false,
    codeTransformers: [],
  },

  vite: {
    server: {
      host: true,
      port: 5173,
    },
  },
})

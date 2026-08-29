import { h, nextTick } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'

import HomeHero from './components/HomeHero.vue'
import ModuleGrid from './components/ModuleGrid.vue'
import ModuleIcon from './components/ModuleIcon.vue'
import ModuleChapters from './components/ModuleChapters.vue'
import LearningPath from './components/LearningPath.vue'
import ChapterMeta from './components/ChapterMeta.vue'
import Callout from './components/Callout.vue'
import RecentUpdates from './components/RecentUpdates.vue'
import ReadingProgress from './components/ReadingProgress.vue'
import SearchDialog from './components/SearchDialog.vue'
import ChapterTools from './components/ChapterTools.vue'
import ProgressDashboard from './components/ProgressDashboard.vue'
import TagCloud from './components/TagCloud.vue'
import SiteCatalog from './components/SiteCatalog.vue'
import Misconceptions from './components/Misconceptions.vue'

import './styles/vars.css'
import './styles/custom.css'

/**
 * 为 Pagefind 标注索引范围：
 * - 只索引正文区（.vp-doc 正文 / .VPHome 首页）
 * - 忽略导航、侧边栏、页脚、目录与搜索组件，避免结果里全是导航词
 *
 * 注意：Pagefind 的规则是站点级的 —— 一旦有页面使用 data-pagefind-body，
 * 未标记该属性的页面将被整体跳过，因此正文页与首页都必须标记到。
 */
function markPagefindRegions() {
  const ignore = '.VPNavBar, .VPSidebar, .VPFooter, .VPDocAside, .VPLocalNav, .VPSkipLink, .pfsearch'
  const body = '.vp-doc, .VPHome'
  document
    .querySelectorAll(ignore)
    .forEach((el) => el.setAttribute('data-pagefind-ignore', ''))
  document
    .querySelectorAll(body)
    .forEach((el) => el.setAttribute('data-pagefind-body', ''))
}

export default {
  extends: DefaultTheme,

  Layout: () =>
    h(DefaultTheme.Layout, null, {
      // 全局阅读进度条（localStorage 实现，未来可替换为服务端进度）
      'layout-top': () => h(ReadingProgress),
      // 自定义搜索（Pagefind 索引）
      'nav-bar-content-after': () => h(SearchDialog),
      // 章节底部学习工具：自查清单 + 本章测验（按路由取数，无数据自动不渲染）
      'doc-after': () => h(ChapterTools),
    }),

    enhanceApp({ app, router }) {
      app.component('HomeHero', HomeHero)
      app.component('ModuleGrid', ModuleGrid)
      app.component('ModuleIcon', ModuleIcon)
      app.component('ModuleChapters', ModuleChapters)
      app.component('LearningPath', LearningPath)
      app.component('ChapterMeta', ChapterMeta)
      app.component('Callout', Callout)
      app.component('RecentUpdates', RecentUpdates)
      app.component('ProgressDashboard', ProgressDashboard)
      app.component('TagCloud', TagCloud)
      app.component('SiteCatalog', SiteCatalog)
      app.component('Misconceptions', Misconceptions)

    if (!import.meta.env.SSR) {
      const mark = () => nextTick(markPagefindRegions)
      mark()
      router.onAfterRouteChanged = mark
    }
  },
} satisfies Theme

import { defineConfig } from 'vitepress'
import { readCatalog } from '../../scripts/catalog.mjs'
const { genres, techniques, frameworks, features } = readCatalog()
const links = (kind, pages) => pages.map(p => ({ text: p.title, link: '/' + kind + '/' + p.id }))
const topicGroups = [...new Set(techniques.map(t => t.group))]
export default defineConfig({
  lang: 'zh-CN', title: 'GameTechMap', description: '从玩家想做的动作，找到第一版需要的功能、技术难点，以及 Unity、Unreal 和框架的选择条件。',
  base: '/GameTechMap/', cleanUrls: false,
  vite: {
    plugins: [{
      name: 'guard-unmounted-vitepress-outline',
      enforce: 'pre',
      transform(source, id) {
        if (!id.endsWith('/vitepress/dist/client/theme-default/composables/outline.js')) return
        // In VitePress 1.6.4 a queued scroll callback can run after the article outline unmounts.
        return source.replace('function activateLink(hash) {',
          'function activateLink(hash) { if (!container.value || !marker.value) return;')
      }
    }]
  },
  themeConfig: {
    socialLinks: [{icon:'github', link:'https://github.com/frank153085/GameTechMap'}],
    siteTitle: 'GameTechMap', nav: [{ text: '技术地图', link: '/' }, {text:'维护指南', link:'/contributing'}],
    sidebar: [{text:'入门',items:[{text:'第一次读技术地图',link:'/guides/getting-started'}]},
      {text:'按功能找',collapsed:true,items:links('features',features)},
      {text:'选型对照',items:[{text:'怎样判断框架的分工',link:'/guides/framework-choices'},{text:'帧同步与状态同步',link:'/guides/sync-models'},{text:'Unity 联机框架对照',link:'/guides/unity-networking'}]},
      { text: '游戏类型', collapsed: false, items: links('genres', genres) },
      {text:'框架索引',collapsed:true,items:links('frameworks',frameworks)},
      ...topicGroups.map(group => ({text:group, collapsed:true,items:links('techniques',techniques.filter(t=>t.group===group))}))],
    outline: {label:'本页导航',level:[2,3]}, docFooter:{prev:'上一篇',next:'下一篇'},
    sidebarMenuLabel:'目录', returnToTopLabel:'返回顶部', darkModeSwitchLabel:'外观',
    search: { provider:'local', options:{ translations:{
      button:{buttonText:'搜索',buttonAriaLabel:'搜索技术地图'},
      modal:{displayDetails:'显示详情',resetButtonTitle:'清空搜索',noResultsText:'没有找到相关条目',
        backButtonTitle:'返回',footer:{selectText:'选择',navigateText:'切换',closeText:'关闭'}}
    }}}
  },
  markdown: {
    config(md) {
      const original = md.renderer.rules.fence!
      md.renderer.rules.fence = (tokens, i, options, env, self) => {
        if (tokens[i].info.trim() !== 'mermaid') return original(tokens,i,options,env,self)
        return '<ArchitectureDiagram :source="' + md.utils.escapeHtml(JSON.stringify(tokens[i].content)) + '" />'
      }
    }
  }
})

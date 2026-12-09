import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import matter from 'gray-matter'
import MarkdownIt from 'markdown-it'

export const project = fileURLToPath(new URL('../', import.meta.url))
import { dimensions } from './dimensions.mjs'

const markdown = new MarkdownIt()
const read = file => fs.readFileSync(file, 'utf8').replaceAll('\r\n', '\n')
const fail = message => { throw new Error(message) }

export function readCatalog(root = project) {
  const ids = new Set()
  function pages(folder) {
    return fs.readdirSync(path.join(root, 'docs', folder)).filter(name => name.endsWith('.md')).sort().map(name => {
      const file = path.join(root, 'docs', folder, name)
      const { data, content } = matter(read(file))
      if (ids.has(data.id)) fail('重复 ID: ' + data.id)
      if (!/^[a-z][a-z0-9-]*$/.test(data.id || '') || name !== data.id + '.md') fail('文件名与 ID 不匹配: ' + file)
      ids.add(data.id)
      for (const field of ['title', 'summary', 'checked']) {
        if (typeof data[field] !== 'string' || !data[field].trim()) fail(file + ' 缺少 ' + field)
      }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(data.checked)) fail(file + ' 缺少核对日期')
      if (!content.includes('https://')) fail(file + ' 缺少参考来源')
      if (folder === 'genres') {
        if (!Array.isArray(data.tech) || !data.tech.some(x => x.level === 'core')) fail(file + ' 缺少核心技术')
        if (!content.includes('```mermaid') || !content.includes('## 原型验收') || !content.includes('## 难点验证')) fail(file + ' 缺少指南正文')
      } else if (!data.group) fail(file + ' 缺少技术分类')
      return data
    }).sort((a,b) => (a.order ?? 999) - (b.order ?? 999) || a.id.localeCompare(b.id))
  }
  const genres = pages('genres')
  const techniques = pages('techniques')
  const frameworks = pages('frameworks')
  const frameworkIds = new Set(frameworks.map(f => f.id))
  for (const page of [...genres, ...techniques]) {
    const seen = new Set()
    if (page.frameworks !== undefined && !Array.isArray(page.frameworks)) fail(page.id + ' 的框架声明应为列表')
    for (const ref of page.frameworks ?? []) {
      if (!frameworkIds.has(ref?.id)) fail(page.id + ' 引用了未知框架: ' + ref?.id)
      if (seen.has(ref.id) || typeof ref.reason !== 'string' || !ref.reason.trim()) fail(page.id + ' 框架引用无效: ' + ref.id)
      seen.add(ref.id)
    }
  }
  const byId = new Map(techniques.map(t => [t.id, t]))
  for (const genre of genres) {
    for (const {key} of dimensions) {
      const dimension = genre.dimensions?.[key]
      if (!dimension || typeof dimension.text !== 'string' || !dimension.text.trim() || !byId.has(dimension.topic)) fail(genre.id + ' 玩法判断或技术入口无效: ' + key)
    }
    const starter = genre.starter
    for (const key of ['group', 'intent', 'now', 'upgrade', 'later']) {
      if (typeof starter?.[key] !== 'string' || !starter[key].trim()) fail(genre.id + ' 缺少入门指引: ' + key)
    }
    const focus = starter.focus
    if (!Array.isArray(focus) || focus.length < 1 || focus.length > 2 ||
        new Set(focus).size !== focus.length || !focus.every(key => dimensions.some(d => d.key === key))) {
      fail(genre.id + ' 需要一至两个不同的有效优先判断')
    }
    const used = new Set()
    for (const ref of genre.tech) {
      if (!byId.has(ref.id)) fail(genre.id + ' 引用了未知技术: ' + ref.id)
      if (used.has(ref.id) || !['core','conditional'].includes(ref.level) || typeof ref.reason !== 'string' || !ref.reason.trim()) fail(genre.id + ' 技术声明无效: ' + ref.id)
      used.add(ref.id)
    }
  }
  return { genres, techniques, frameworks, dimensions }
}

function generated(file, lines, write, marker = 'map') {
  const before = read(file)
  const block = new RegExp('<!-- ' + marker + ':start -->[\\s\\S]*?<!-- ' + marker + ':end -->','g')
  if ([...before.matchAll(block)].length !== 1) fail(file + ' 需要一个地图索引区块')
  const after = before.replace(block, () => ['<!-- '+marker+':start -->','',...lines,'','<!-- '+marker+':end -->'].join('\n'))
  if (after === before) return
  if (!write) fail(file + ' 索引需要更新，请运行 npm run sync')
  fs.writeFileSync(file, after)
}

export function syncCatalog(root, write) {
  const catalog = readCatalog(root)
  const { genres, techniques, frameworks } = catalog
  const byId = new Map(techniques.map(t => [t.id,t]))
  const frameworkById = new Map(frameworks.map(f => [f.id,f]))
  const frameworkLines = page => (page.frameworks ?? []).map(ref =>
    '- [' + frameworkById.get(ref.id).title + '](../frameworks/' + ref.id + '.md)　' + ref.reason)
  const appendFrameworks = (page, lines) => page.frameworks?.length
    ? [...lines,'','### 可选框架','',...frameworkLines(page)] : lines
  const label = level => level === 'core' ? '核心' : '按需'
  for (const g of genres) {
    const lines = g.tech.map(r => '- **' + label(r.level) + '** · [' + byId.get(r.id).title + '](../techniques/' + r.id + '.md)　' + r.reason)
    const file = path.join(root,'docs/genres',g.id+'.md')
    const decisions = dimensions.map(({key,question}) => {
      const {text,topic} = g.dimensions[key]
      return '- <a id="decision-'+key+'"></a>**'+question+'** '+text+' ['+byId.get(topic).title+'](../techniques/'+topic+'.md)'
    })
    const starter = g.starter
    const questions = starter.focus.map(key => {
      const dimension = dimensions.find(d => d.key === key)
      return '[' + dimension.label + '](#decision-' + key + ')'
    })
    generated(file, ['## 我想' + starter.intent, '', '先想清楚' + questions.join('和') + '。也可以直接看[第一版怎么取舍](#第一版怎么取舍)。'], write, 'starter')
    generated(file, [
      '- **现在需要什么？** ' + starter.now,
      '- **什么条件下再升级？** ' + starter.upgrade,
      '- **可以暂缓什么？** ' + starter.later
    ], write, 'scope')
    generated(file,decisions,write,'dimensions')
    generated(file,appendFrameworks(g,lines),write)
  }
  for (const t of techniques) {
    const lines = genres.flatMap(g => g.tech.filter(r => r.id === t.id).map(r => '- ['+g.title+'](../genres/'+g.id+'.md) · '+label(r.level)+'　'+r.reason))
    generated(path.join(root,'docs/techniques',t.id+'.md'),appendFrameworks(t,lines.length ? lines : ['此专题可独立阅读。']),write)
  }
  for (const f of frameworks) {
    const lines = []
    for (const [folder,items] of [['genres',genres],['techniques',techniques]]) {
      for (const page of items) {
        const ref = page.frameworks?.find(ref => ref.id === f.id)
        if (ref) lines.push('- ['+page.title+'](../'+folder+'/'+page.id+'.md)　'+ref.reason)
      }
    }
    generated(path.join(root,'docs/frameworks',f.id+'.md'),lines.length ? lines : ['此框架可独立阅读。'],write)
  }
  const list = (folder,items) => items.map(x => '- ['+x.title+'](docs/'+folder+'/'+x.id+'.md)　'+x.summary)
  generated(path.join(root,'README.md'),['## 游戏类型','',...genres.map(g => '- [' + g.starter.intent + '](docs/genres/' + g.id + '.md) · ' + g.title),'','## 共用技术','',...list('techniques',techniques),'','## 框架索引','',...list('frameworks',frameworks)],write)
  return catalog
}

function headingIds(text) {
  const ids = new Set()
  for (const match of text.matchAll(/^#{1,6}\s+(.+)$/gm)) {
    const explicit = match[1].match(/\{#([^}]+)\}\s*$/)
    ids.add(explicit ? explicit[1] : match[1].trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu,'').replace(/\s+/g,'-'))
  }
  for (const m of text.matchAll(/\bid=["']([^"']+)["']/g)) ids.add(m[1])
  return ids
}

export function checkLinks(root) {
  function check(file, href) {
    if (/^(?:[a-z][\w+.-]*:|\/\/)/i.test(href)) return
    const [pathname, fragment] = href.split('#')
    const name = decodeURIComponent(pathname.split('?')[0])
    let target = !name ? file : name.startsWith('/') ? path.join(root,'docs',name.slice(1)) : path.resolve(path.dirname(file),name)
    if (!fs.existsSync(target) && fs.existsSync(target+'.md')) target += '.md'
    if (fs.existsSync(target) && fs.statSync(target).isDirectory()) target = path.join(target,'index.md')
    if (!fs.existsSync(target)) fail('失效链接: '+path.relative(root,file)+' → '+href)
    if (fragment && target.endsWith('.md') && !headingIds(matter(read(target)).content).has(decodeURIComponent(fragment))) fail('失效锚点: '+href+' in '+file)
  }
  function walk(dir) {
    for (const entry of fs.readdirSync(dir,{withFileTypes:true})) {
      if (entry.name.startsWith('.') || entry.name === 'node_modules') continue
      const file = path.join(dir,entry.name)
      if (entry.isDirectory()) { walk(file); continue }
      if (!file.endsWith('.md')) continue
      const visit = tokens => {
        for (const token of tokens) {
          if (token.type === 'link_open' || token.type === 'image') check(file,token.attrGet(token.type === 'image' ? 'src' : 'href'))
          if (token.children) visit(token.children)
        }
      }
      visit(markdown.parse(matter(read(file)).content,{}))
    }
  }
  walk(root)
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  try {
    const {genres,techniques,frameworks} = syncCatalog(project,process.argv.includes('--write'))
    checkLinks(project)
    console.log('内容校验通过：'+genres.length+' 种玩法，'+techniques.length+' 项技术，'+frameworks.length+' 个框架。')
  } catch (error) { console.error(error.message); process.exitCode = 1 }
}

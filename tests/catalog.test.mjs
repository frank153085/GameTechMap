import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { project, readCatalog, syncCatalog, checkLinks } from '../scripts/catalog.mjs'

function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(),'game-tech-map-test-'))
  t.after(()=>fs.rmSync(root,{recursive:true,force:true}))
  fs.mkdirSync(path.join(root,'docs'))
  for (const folder of ['genres','techniques','frameworks','guides','features']) fs.cpSync(path.join(project,'docs',folder),path.join(root,'docs',folder),{recursive:true})
  for (const file of ['README.md','docs/contributing.md','docs/index.md']) fs.copyFileSync(path.join(project,file),path.join(root,file))
  return root
}

test('塔防、卡牌与动作 RPG 共享效果；格斗回滚由在线条件触发',()=>{
  const {genres} = readCatalog()
  for(const id of ['tower-defense','turn-card','action-rpg']) assert.ok(genres.find(g=>g.id===id).tech.some(r=>r.id==='effects' && r.level==='core'))
  const fighting = genres.find(g=>g.id==='fighting')
  assert.ok(fighting.tech.some(r=>r.id==='motion' && r.level==='core'))
  assert.ok(fighting.tech.some(r=>r.id==='rollback' && r.level==='conditional'))
})

test('第 17 种玩法通过同一份元数据进入地图、README 和技术反查',t=>{
  const root = fixture(t)
  const dir = path.join(root,'docs/genres')
  const input = fs.readFileSync(path.join(dir,'tower-defense.md'),'utf8')
  fs.writeFileSync(path.join(dir,'new-mode.md'),input.replace('id: tower-defense','id: new-mode').replace('title: "塔防"','title: "新玩法"'))
  const {genres} = syncCatalog(root,true)
  const added = genres.find(g=>g.id==='new-mode')
  assert.ok(added.tech.some(r=>r.id==='effects'))
  assert.equal(added.starter.intent, genres.find(g=>g.id==='tower-defense').starter.intent)
  assert.ok(fs.readFileSync(path.join(root,'README.md'),'utf8').includes('[' + added.starter.intent + '](docs/genres/new-mode.md)'))
  assert.match(fs.readFileSync(path.join(root,'README.md'),'utf8'),/genres\/new-mode\.md/)
  assert.match(fs.readFileSync(path.join(root,'docs/techniques/effects.md'),'utf8'),/genres\/new-mode\.md/)
  syncCatalog(root,false)
  checkLinks(root)
})

test('拒绝已有 ID 和未知技术',t=>{
  const root=fixture(t)
  const dir=path.join(root,'docs/techniques')
  const collision=path.join(dir,'tower-defense.md')
  fs.writeFileSync(collision,fs.readFileSync(path.join(dir,'effects.md'),'utf8').replace('id: effects','id: tower-defense'))
  assert.throws(()=>readCatalog(root),/重复 ID/)
  fs.unlinkSync(collision)
  const file=path.join(root,'docs/genres/tower-defense.md')
  fs.writeFileSync(file,fs.readFileSync(file,'utf8').replace('id: effects','id: missing-ability'))
  assert.throws(()=>readCatalog(root),/未知技术/)
})

test('检查普通链接、参考式链接和页内锚点',t=>{
  const root=fixture(t)
  const file=path.join(root,'README.md')
  fs.appendFileSync(file,'\n[资料][source]\n\n[source]: docs/lost.md\n')
  assert.throws(()=>checkLinks(root),/失效链接/)
  fs.writeFileSync(file,'[技术](docs/genres/tower-defense.md#不存在的标题)')
  assert.throws(()=>checkLinks(root),/失效锚点/)
  fs.writeFileSync(file,'[技术](docs/genres/tower-defense.md#技术组合)')
  checkLinks(root)
})

test('四项判断与正文链接一致，缺失判断时校验失败',t=>{
  const root=fixture(t)
  const {genres,dimensions} = syncCatalog(root,false)
  for (const g of genres) {
    const doc=fs.readFileSync(path.join(root,'docs/genres',g.id+'.md'),'utf8')
    for (const {key} of dimensions) assert.ok(doc.includes(g.dimensions[key].text))
  }
  const file=path.join(root,'docs/genres/fighting.md')
  fs.writeFileSync(file,fs.readFileSync(file,'utf8').replace('  feedback:','  unmatched:'))
  assert.throws(()=>readCatalog(root),/玩法判断/)
})

test('新增框架自动进入目录和两个方向的引用，陈旧内容及错误引用会被发现',t=>{
  const root=fixture(t)
  const fw=path.join(root,'docs/frameworks')
  const extra=path.join(fw,'trial-kit.md')
  const original=fs.readFileSync(path.join(fw,'luban.md'),'utf8')
  fs.writeFileSync(extra,original.replace('id: luban','id: trial-kit').replace('title: "Luban"','title: "试验框架"'))
  for (const rel of ['genres/idle.md','techniques/content.md']) {
    const file=path.join(root,'docs',rel)
    fs.writeFileSync(file,fs.readFileSync(file,'utf8').replace('frameworks:\n','frameworks:\n  - id: trial-kit\n    reason: 新框架引用测试。\n'))
  }
  assert.throws(()=>syncCatalog(root,false),/索引需要更新/)
  const {frameworks}=syncCatalog(root,true)
  assert.ok(frameworks.some(f=>f.id==='trial-kit'))
  const backlinks=fs.readFileSync(extra,'utf8')
  assert.match(backlinks,/genres\/idle\.md/)
  assert.match(backlinks,/techniques\/content\.md/)
  for (const file of ['README.md','docs/genres/idle.md','docs/techniques/content.md']) {
    assert.match(fs.readFileSync(path.join(root,file),'utf8'),/frameworks\/trial-kit\.md/)
  }
  checkLinks(root)
  fs.writeFileSync(extra,original)
  assert.throws(()=>readCatalog(root),/重复 ID/)
  fs.unlinkSync(extra)
  assert.throws(()=>readCatalog(root),/未知框架/)
})

test('入门入口与各篇的优先问题及首版取舍一致', () => {
  const {genres, dimensions} = syncCatalog(project, false)
  for (const genre of genres) {
    const page = fs.readFileSync(path.join(project, 'docs/genres', genre.id + '.md'), 'utf8')
    const intro = page.split('<!-- starter:start -->')[1].split('<!-- starter:end -->')[0]
    assert.ok(intro.includes('我想' + genre.starter.intent))
    for (const key of genre.starter.focus) {
      const label = dimensions.find(d => d.key === key).label
      assert.ok(intro.includes('[' + label + '](#decision-' + key + ')'))
    }
    const summary = page.split('<!-- scope:start -->')[1].split('<!-- scope:end -->')[0]
    for (const field of ['now', 'upgrade', 'later']) assert.ok(summary.includes(genre.starter[field]))
  }
})

test('拒绝空入门目标、重复或不存在的优先问题，并发现未同步的取舍', t => {
  const root = fixture(t)
  const file = path.join(root, 'docs/genres/tower-defense.md')
  const original = fs.readFileSync(file, 'utf8')
  for (const value of ['[]', '[authority, authority]', '[budget]', '[simulation, authority, feedback]']) {
    fs.writeFileSync(file, original.replace(/  focus: .+/, '  focus: ' + value))
    assert.throws(() => readCatalog(root), /优先判断/)
  }
  fs.writeFileSync(file, original.replace(/  intent: .+/, '  intent: ""'))
  assert.throws(() => readCatalog(root), /入门指引/)
  fs.writeFileSync(file, original.replace(/  later: .+/, '  later: 暂缓异步活动。'))
  assert.throws(() => syncCatalog(root, false), /索引需要更新/)
  syncCatalog(root, true)
  assert.match(fs.readFileSync(file, 'utf8'), /暂缓异步活动。[\n\r]+<!-- scope:end -->/)
})

test('每个矩阵标记有独立锚点，塔防开关的两种理由均进入正文', () => {
  const {genres, features} = syncCatalog(project, false)
  const featureIds = features.map(f => f.id)
  for (const id of ['stack-effects','resume-progress','join-friends','ship-item','frame-time','player-feedback']) {
    assert.ok(featureIds.includes(id))
  }
  for (const g of genres) {
    const doc = fs.readFileSync(path.join(project, 'docs/genres', g.id + '.md'), 'utf8')
    for (const r of g.tech) {
      assert.equal(doc.split('id="tech-' + r.id + '"').length - 1, 1)
      if (r.when) assert.ok(doc.slice(doc.indexOf('id="tech-' + r.id + '"')).split('\n')[0].includes(r.activeReason))
    }
  }
  const tower = genres.find(g => g.id === 'tower-defense')
  const triggers = Object.fromEntries(tower.tech.filter(r => r.when).map(r => [r.id, r.when]))
  assert.deepEqual(triggers, {navigation:'reroute', save:'checkpoint', authority:'coop', 'state-sync':'coop'})
})

test('拒绝未知与重复的玩法条件，已修改的条件解释必须同步', t => {
  const root = fixture(t)
  const file = path.join(root, 'docs/genres/tower-defense.md')
  const original = fs.readFileSync(file, 'utf8')
  fs.writeFileSync(file, original.replace('when: reroute', 'when: missing'))
  assert.throws(() => readCatalog(root), /触发条件/)
  fs.writeFileSync(file, original.replace('  - id: checkpoint', '  - id: coop'))
  assert.throws(() => readCatalog(root), /玩法条件无效/)
  fs.writeFileSync(file, original.replace('  activeReason: 道路允许建塔后', '  activeReason: 如果开放道路建造'))
  assert.throws(() => syncCatalog(root, false), /索引需要更新/)
  syncCatalog(root, true)
  checkLinks(root)
})

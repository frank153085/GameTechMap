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
  for (const folder of ['genres','techniques']) fs.cpSync(path.join(project,'docs',folder),path.join(root,'docs',folder),{recursive:true})
  for (const file of ['README.md','docs/contributing.md']) fs.copyFileSync(path.join(project,file),path.join(root,file))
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
  assert.ok(genres.find(g=>g.id==='new-mode').tech.some(r=>r.id==='effects'))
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

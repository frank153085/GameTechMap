<script setup>
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { data } from './catalog.data'
const { genres, techniques, frameworks, dimensions } = data
const dimension = ref(dimensions[0].key)
const frameworkGroups = [...new Set(frameworks.map(f => f.group))]
const techById = new Map(techniques.map(t => [t.id,t]))
const groups = [...new Set(techniques.map(t=>t.group))]
const starterGroups = [...new Set(genres.map(g => g.starter.group))]
const mode = ref('starter')
const group = ref(groups[0])
const topic = ref(techniques.find(t=>t.id==='effects')?.id ?? techniques[0].id)
const columns = computed(()=>techniques.filter(t=>t.group===group.value))
const selected = computed(()=>techniques.find(t=>t.id===topic.value))
const uses = computed(()=>genres.flatMap(g=>g.tech.filter(r=>r.id===topic.value).map(r=>({genre:g,...r}))))
const link = (kind,id) => withBase('/'+kind+'/'+id+'.html')
const reference = (g,t) => g.tech.find(r=>r.id===t.id)
const level = value=>value==='core'?'核心':'按需'
function inspect(id) { topic.value=id; mode.value='topic' }
</script>
<template>
<main class="map-page" aria-label="游戏技术地图">
  <header class="map-intro">
    <h1>游戏开发技术地图</h1>
    <p>选一个你想让玩家完成的动作，看看第一版需要哪些功能、哪里容易出错，以及何时值得引入框架。</p>
    <a class="intro-link" :href="link('guides','getting-started')">第一次读技术地图 →</a>
  </header>
  <section aria-label="交叉索引">
    <div class="map-toolbar">
      <div class="map-modes" aria-label="阅读方式">
        <button :aria-pressed="mode==='starter'" @click="mode='starter'">从游戏想法开始</button>
        <button :aria-pressed="mode==='genre'" @click="mode='genre'">玩法与技术矩阵</button>
        <button :aria-pressed="mode==='dimension'" @click="mode='dimension'">比较玩法约束</button>
        <button :aria-pressed="mode==='topic'" @click="mode='topic'">按共用技术</button>
        <button :aria-pressed="mode==='framework'" @click="mode='framework'">按框架看</button>
      </div>
      <label v-if="mode==='genre'">技术分类 <select v-model="group"><option v-for="item in groups" :key="item">{{item}}</option></select></label>
      <label v-else-if="mode==='dimension'">比较维度 <select v-model="dimension"><option v-for="d in dimensions" :key="d.key" :value="d.key">{{d.label}}</option></select></label>
      <label v-else-if="mode==='topic'">共用技术 <select v-model="topic"><optgroup v-for="cat in groups" :key="cat" :label="cat"><option v-for="t in techniques.filter(t=>t.group===cat)" :value="t.id" :key="t.id">{{t.title}}</option></optgroup></select></label>
    </div>
    <div v-if="mode==='starter'" class="starter-groups">
      <section v-for="category in starterGroups" :key="category">
        <h2>{{category}}</h2>
        <ul>
          <li v-for="g in genres.filter(g => g.starter.group === category)" :key="g.id">
            <a :href="link('genres',g.id)">
              <span>{{g.starter.intent}}</span><small>{{g.title}}</small>
            </a>
          </li>
        </ul>
      </section>
    </div>
    <template v-else-if="mode==='genre'">
      <div class="map-caption"><span>{{genres.length}} 种玩法 · {{techniques.length}} 项技术 · {{frameworks.length}} 个框架</span><span><b>●</b> 核心　<span class="ring">◇</span> 按需　— 未列入示例</span></div>
      <p class="matrix-context">每行对应文章里的具体玩法。例如塔防行允许摆塔改道，因此把寻路列为核心。</p>
      <div class="matrix-scroll" role="region" aria-label="玩法与技术对照，可横向滚动" tabindex="0">
        <table class="tech-matrix"><thead><tr><th scope="col">游戏类型</th><th v-for="t in columns" :key="t.id" scope="col"><button @click="inspect(t.id)">{{t.title}}</button></th></tr></thead>
        <tbody><tr v-for="g in genres" :key="g.id"><th scope="row"><a :href="link('genres',g.id)">{{g.title}}</a></th>
        <td v-for="t in columns" :key="t.id"><a v-if="reference(g,t)" :class="reference(g,t).level" :href="link('genres',g.id)+'#技术组合'" :title="reference(g,t).reason" :aria-label="g.title+'，'+t.title+'，'+level(reference(g,t).level)+'。'+reference(g,t).reason">{{reference(g,t).level==='core'?'●':'◇'}}</a><span v-else class="empty-mark" aria-label="未列入示例">—</span></td></tr></tbody></table>
      </div>
    </template>
    <template v-else-if="mode==='dimension'">
      <h2 class="section-heading">{{dimensions.find(d=>d.key===dimension).question}}</h2>
      <dl class="decision-list">
        <div v-for="g in genres" :key="g.id"><dt><a :href="link('genres',g.id)+'#玩法约束与架构选择'">{{g.title}}</a></dt>
          <dd>{{g.dimensions[dimension].text}} <a :href="link('techniques',g.dimensions[dimension].topic)">{{techById.get(g.dimensions[dimension].topic).title}}</a></dd></div>
      </dl>
    </template>
    <template v-else-if="mode==='framework'">
      <section v-for="category in frameworkGroups" :key="category" class="framework-group">
        <h2 class="section-heading">{{category}}</h2>
        <dl class="decision-list"><div v-for="f in frameworks.filter(f=>f.group===category)" :key="f.id">
          <dt><a :href="link('frameworks',f.id)">{{f.title}}</a></dt><dd>{{f.summary}}</dd>
        </div></dl>
      </section>
    </template>
    <template v-else>
      <article class="map-topic"><h2>{{selected.title}}</h2><p>{{selected.summary}}</p><a :href="link('techniques',selected.id)">阅读专题与引擎实现 →</a></article>
      <div class="use-grid"><article v-for="r in uses" :key="r.genre.id"><div class="use-heading"><a :href="link('genres',r.genre.id)">{{r.genre.title}}</a><span>{{level(r.level)}}</span></div><p>{{r.reason}}</p></article></div>
    </template>
  </section>
  <aside class="further-guides" aria-label="专题对照">
    <h2 class="section-heading">进一步比较技术方案</h2>
    <nav class="guide-links" aria-label="选型对照"><a :href="link('guides','sync-models')">帧同步与状态同步</a><a :href="link('guides','unity-networking')">Unity 联机框架对照</a><a :href="link('techniques','asset-updates')">资源与配置更新</a></nav>
  </aside>
</main>
</template>

<script setup>
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { data } from './catalog.data'
const { genres, techniques } = data
const groups = [...new Set(techniques.map(t=>t.group))]
const mode = ref('genre')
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
  <header class="map-intro"><h1>游戏开发技术地图</h1><p>从一种玩法出发，找到核心系统、选型依据和第一个值得做的原型。</p></header>
  <section aria-label="交叉索引">
    <div class="map-toolbar">
      <div class="map-modes" aria-label="阅读方式">
        <button :aria-pressed="mode==='genre'" @click="mode='genre'">按游戏类型</button>
        <button :aria-pressed="mode==='topic'" @click="mode='topic'">按共用技术</button>
      </div>
      <label v-if="mode==='genre'">技术分类 <select v-model="group"><option v-for="item in groups" :key="item">{{item}}</option></select></label>
      <label v-else>共用技术 <select v-model="topic"><optgroup v-for="cat in groups" :key="cat" :label="cat"><option v-for="t in techniques.filter(t=>t.group===cat)" :value="t.id" :key="t.id">{{t.title}}</option></optgroup></select></label>
    </div>
    <template v-if="mode==='genre'">
      <div class="map-caption"><span>{{genres.length}} 种玩法 · {{techniques.length}} 项技术</span><span><b>●</b> 核心　<span class="ring">◇</span> 按需　— 未列入示例</span></div>
      <div class="matrix-scroll" role="region" aria-label="玩法与技术对照，可横向滚动" tabindex="0">
        <table class="tech-matrix"><thead><tr><th scope="col">游戏类型</th><th v-for="t in columns" :key="t.id" scope="col"><button @click="inspect(t.id)">{{t.title}}</button></th></tr></thead>
        <tbody><tr v-for="g in genres" :key="g.id"><th scope="row"><a :href="link('genres',g.id)">{{g.title}}</a></th>
        <td v-for="t in columns" :key="t.id"><a v-if="reference(g,t)" :class="reference(g,t).level" :href="link('genres',g.id)+'#技术组合'" :title="reference(g,t).reason" :aria-label="g.title+'，'+t.title+'，'+level(reference(g,t).level)+'。'+reference(g,t).reason">{{reference(g,t).level==='core'?'●':'◇'}}</a><span v-else class="empty-mark" aria-label="未列入示例">—</span></td></tr></tbody></table>
      </div>
    </template>
    <template v-else>
      <article class="map-topic"><h2>{{selected.title}}</h2><p>{{selected.summary}}</p><a :href="link('techniques',selected.id)">阅读专题与引擎实现 →</a></article>
      <div class="use-grid"><article v-for="r in uses" :key="r.genre.id"><div class="use-heading"><a :href="link('genres',r.genre.id)">{{r.genre.title}}</a><span>{{level(r.level)}}</span></div><p>{{r.reason}}</p></article></div>
    </template>
  </section>
</main>
</template>

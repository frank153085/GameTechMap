<script setup>
import { computed, nextTick, ref } from 'vue'
import { withBase } from 'vitepress'

const props = defineProps({
  genres: { type: Array, required: true },
  columns: { type: Array, required: true }
})
defineEmits(['inspect'])
const enabled = defineModel('enabled', { type: Array, required: true })
const detail = ref(null)
const dialog = ref(null)
const configurable = computed(() => props.genres.filter(g => g.conditions))
const genreLink = g => withBase('/genres/' + g.id + '.html')
const isOn = (g, id) => enabled.value.includes(g.id + '/' + id)
const rows = computed(() => props.genres.map(genre => ({
  genre,
  cells: props.columns.map(topic => {
    const ref = genre.tech.find(r => r.id === topic.id)
    if (!ref) return null
    const active = ref.when && isOn(genre, ref.when)
    return {
      id: topic.id,
      title: topic.title,
      level: active ? 'core' : ref.level,
      reason: active ? ref.activeReason : ref.reason,
      condition: ref.when ? genre.conditions.find(c => c.id === ref.when).label : null,
      active: Boolean(active)
    }
  })
})))
const label = level => level === 'core' ? '核心' : '按需'
async function explain(genre, cell) {
  detail.value = { genre, cell }
  await nextTick()
  dialog.value.showModal()
}
</script>

<template>
  <fieldset v-for="g in configurable" :key="g.id" class="condition-box">
    <legend>{{g.title}}：选择你的玩法条件</legend>
    <p>{{g.baseline}}</p>
    <div class="condition-toggles">
      <label v-for="c in g.conditions" :key="c.id">
        <input v-model="enabled" type="checkbox" :value="g.id + '/' + c.id">
        {{c.label}}
      </label>
    </div>
    <ul class="condition-results" aria-live="polite">
      <li v-for="c in g.conditions" :key="c.id">{{isOn(g,c.id) ? c.on : c.off}}</li>
    </ul>
    <a :href="genreLink(g) + '#根据玩法条件选技术'">在{{g.title}}指南中核对条件</a>
  </fieldset>
  <p class="matrix-context">选择表中的标记可查看引入理由，并跳到文章的对应条目。● 表示核心，◇ 表示按需，— 表示此玩法示例未列入。</p>
  <div class="matrix-scroll" role="region" aria-label="玩法与技术对照，可横向滚动" tabindex="0">
    <table class="tech-matrix">
      <thead><tr>
        <th scope="col">游戏类型</th>
        <th v-for="t in columns" :key="t.id" scope="col"><button @click="$emit('inspect', t.id)">{{t.title}}</button></th>
      </tr></thead>
      <tbody>
        <tr v-for="{genre, cells} in rows" :key="genre.id">
          <th scope="row"><a :href="genreLink(genre)">{{genre.title}}</a></th>
          <td v-for="(cell, index) in cells" :key="columns[index].id">
            <button v-if="cell" :class="cell.level" :aria-label="genre.title + '，' + cell.title + '，' + label(cell.level)" aria-haspopup="dialog" @click="explain(genre,cell)">
              {{cell.level === 'core' ? '●' : '◇'}}
            </button>
            <span v-else class="empty-mark" aria-label="未列入示例">—</span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
  <dialog ref="dialog" class="matrix-detail" aria-labelledby="requirement-title">
    <template v-if="detail">
      <h2 id="requirement-title">{{detail.genre.title}} · {{detail.cell.title}}</h2>
      <p class="detail-level">{{label(detail.cell.level)}}<template v-if="detail.cell.condition"> · {{detail.cell.condition}}（{{detail.cell.active ? '开启' : '关闭'}}）</template></p>
      <p>{{detail.cell.reason}}</p>
      <div class="detail-actions">
        <a :href="genreLink(detail.genre) + '#tech-' + detail.cell.id" @click="dialog.close()">读这项技术的玩法说明 →</a>
        <button @click="dialog.close()">关闭</button>
      </div>
    </template>
  </dialog>
</template>

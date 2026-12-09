<script setup>
import { ref, useId, watch, onMounted, onBeforeUnmount } from 'vue'
import { useData } from 'vitepress'
import libraryUrl from 'mermaid/dist/mermaid.min.js?url'
const props = defineProps({source:String})
const { isDark } = useData()
const figure = ref(null)
const error = ref(false)
let revision = 0
const diagramId = useId()
let narrowScreen
async function draw() {
  const ticket = ++revision
  try {
    if (!window.mermaid) {
      if (!window.gameTechMermaid) window.gameTechMermaid = new Promise((resolve,reject) => {
        const script = document.createElement('script')
        script.src = libraryUrl
        script.onload = resolve
        script.onerror = () => { delete window.gameTechMermaid; reject(new Error('load')) }
        document.head.append(script)
      })
      await window.gameTechMermaid
    }
    if (!figure.value || ticket !== revision) return
    window.mermaid.initialize({startOnLoad:false,securityLevel:'strict',theme:isDark.value?'dark':'neutral',flowchart:{htmlLabels:false,useMaxWidth:true}})
    const id = 'architecture-'+diagramId+'-'+ticket
    const source = narrowScreen?.matches ? props.source.replace(/^flowchart LR\b/m,'flowchart TB') : props.source
    const {svg} = await window.mermaid.render(id,source)
    if (figure.value && ticket === revision) {figure.value.innerHTML = svg; error.value=false}
  } catch { error.value=true }
}
onMounted(() => {
  narrowScreen = window.matchMedia('(max-width: 600px)')
  narrowScreen.addEventListener('change',draw)
  draw()
})
onBeforeUnmount(() => {
  revision++
  narrowScreen?.removeEventListener('change',draw)
})
watch([() => props.source,isDark],draw,{flush:'post'})
</script>
<template><figure class="architecture" :class="{sequence:source.trimStart().startsWith('sequenceDiagram')}"><div ref="figure" role="img" aria-label="玩法架构与数据流"></div><details :open="error"><summary>查看架构图源码</summary><pre>{{source}}</pre></details></figure></template>

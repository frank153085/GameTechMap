import DefaultTheme from 'vitepress/theme'
import ArchitectureDiagram from './ArchitectureDiagram.vue'
import TechMap from './TechMap.vue'
import './map.css'
export default {extends:DefaultTheme,enhanceApp({app}) {
  app.component('ArchitectureDiagram',ArchitectureDiagram)
  app.component('TechMap',TechMap)
}}

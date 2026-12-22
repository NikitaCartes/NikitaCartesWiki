import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import LanguageSwitch from './LanguageSwitch.vue'
import { setupMermaidViewer } from './MermaidViewer.js'
import './style.css'

export default {
  ...DefaultTheme,
  enhanceApp() {
    setupMermaidViewer()
  },
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'nav-bar-content-after': () => h(LanguageSwitch),
      'nav-screen-content-before': () => h(LanguageSwitch, { screen: true }),
    })
  },
}

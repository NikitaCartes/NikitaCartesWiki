import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import LanguageSwitch from './LanguageSwitch.vue'
import './style.css'

export default {
  ...DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'nav-bar-content-after': () => h(LanguageSwitch),
      'nav-screen-content-before': () => h(LanguageSwitch, { screen: true }),
    })
  },
}

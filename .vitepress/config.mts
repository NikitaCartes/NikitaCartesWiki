import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'
import { generate } from './wiki.mjs'
import { LANGUAGES } from './languages.mjs'

const { sidebars, locales } = generate()
const searchLocales = Object.fromEntries(
  Object.entries(LANGUAGES).filter(([code, value]) => code !== 'en' && value.search)
    .map(([code, value]) => [code, { translations: value.search.translations }]),
)

export default withMermaid(defineConfig({
  title: 'NikitaCartes Wiki',
  description: 'Wiki of the NikitaCartes Minecraft mods',
  // GitHub Pages serves the site from /NikitaCartesWiki/. A server of your own serves it from /.
  base: process.env.BASE ?? '/',
  srcDir: 'generated',
  cleanUrls: true,
  locales,
  markdown: { languageAlias: { hocon: 'properties' } }, // Shiki has no HOCON grammar
  // Same rendering settings as the GitHub wiki.
  mermaid: {
    look: 'neo',
    flowchart: { diagramPadding: 48 },
    sequence: { diagramMarginY: 40 },
  },
  themeConfig: {
    sidebar: sidebars,
    search: { provider: 'local', options: { locales: searchLocales } },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/NikitaCartes' },
      { icon: 'discord', link: 'https://discord.gg/UY4nhvUzaK' },
    ],
  },
}))

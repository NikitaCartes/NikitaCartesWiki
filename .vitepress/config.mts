import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'
import { generate } from './wiki.mjs'

export default withMermaid(defineConfig({
  title: 'NikitaCartes Wiki',
  description: 'Wiki of the NikitaCartes Minecraft mods',
  // GitHub Pages serves the site from /NikitaCartesWiki/. A server of your own serves it from /.
  base: process.env.BASE ?? '/',
  srcDir: 'generated',
  cleanUrls: true,
  markdown: { languageAlias: { hocon: 'properties' } }, // Shiki has no HOCON grammar
  themeConfig: {
    sidebar: generate(),
    search: { provider: 'local' },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/NikitaCartes' },
      { icon: 'discord', link: 'https://discord.gg/UY4nhvUzaK' },
    ],
  },
}))

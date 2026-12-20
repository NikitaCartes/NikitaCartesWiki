import assert from 'node:assert/strict'
import test from 'node:test'
import { convertWikiLinks, parseSidebar, rewriteLinks } from './wiki.mjs'

test('convertWikiLinks changes the GitHub wiki syntax to Markdown', () => {
  assert.equal(convertWikiLinks('[[img/a.gif|Cannot load gif.]]'), '![Cannot load gif.](img/a.gif)')
  assert.equal(convertWikiLinks('[[/img/a.png|alt=Cat]]'), '![Cat](img/a.png)')
  assert.equal(convertWikiLinks('[[Global password]]'), '[Global password](Global-password)')
  assert.equal(convertWikiLinks('[[the config|Config]]'), '[the config](Config)')
})

test('rewriteLinks changes wiki links and keeps other links', () => {
  const pages = { Config: 'EasyAuth/Config.md', Home: 'EasyAuth/index.md' }
  const md = '[a](Config#main) [b](Home) [c](https://x.org) [d](img/a.gif) [e](Missing)'
  assert.equal(
    rewriteLinks(md, 'EasyAuth/4.x/Sessions.md', (t) => pages[t]),
    '[a](../Config.md#main) [b](../index.md) [c](https://x.org) [d](img/a.gif) [e](Missing)',
  )
  assert.equal(rewriteLinks('[a](Config)', 'EasyAuth/Home.md', (t) => pages[t]), '[a](./Config.md)')
})

test('link conversion skips code', () => {
  const md = '[[Page]] `[[Page]]`\n\n```mermaid\n[[Page]]\n```\n\n~~~\n[[Page]]\n~~~\n'
  assert.equal(
    convertWikiLinks(md),
    '[Page](Page) `[[Page]]`\n\n```mermaid\n[[Page]]\n```\n\n~~~\n[[Page]]\n~~~\n',
  )
  const md2 = '[a](Page) `[a](Page)`\n\n```md\n[a](Page)\n```\n'
  assert.equal(
    rewriteLinks(md2, 'Home.md', (t) => t === 'Page' && 'Page.md'),
    '[a](./Page.md) `[a](Page)`\n\n```md\n[a](Page)\n```\n',
  )
})

test('parseSidebar makes groups from bold lines and headings', () => {
  const md = '### EasyAuth\n\n**Start**\n* [Home](Home)\n* [Gone](Gone)\n\n**Setup**\n* [Config](Config#x)\n'
  const linkOf = (t) => t !== 'Gone' && '/' + t
  assert.deepEqual(parseSidebar(md, linkOf), [
    { text: 'Start', items: [{ text: 'Home', link: '/Home' }] },
    { text: 'Setup', items: [{ text: 'Config', link: '/Config' }] },
  ])
})

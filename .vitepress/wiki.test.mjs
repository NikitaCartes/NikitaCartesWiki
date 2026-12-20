import assert from 'node:assert/strict'
import test from 'node:test'
import { blobHash, convertWikiLinks, parseLangBranch, parseSidebar, renderPage, rewriteLinks, sourceHash, translationState } from './wiki.mjs'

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

test('parseLangBranch accepts lang/<lang>/<version> branches only', () => {
  assert.deepEqual(parseLangBranch('lang/ru/latest'), { lang: 'ru', version: 'latest' })
  assert.deepEqual(parseLangBranch('lang/ru/2.x'), { lang: 'ru', version: '2.x' })
  assert.deepEqual(parseLangBranch('lang/pt-BR/latest'), { lang: 'pt-BR', version: 'latest' })
  assert.equal(parseLangBranch('3.x'), undefined)
  assert.equal(parseLangBranch('lang/ru'), undefined)
})

test('sourceHash reads the source hash from frontmatter', () => {
  const hash = 'a'.repeat(40)
  assert.equal(sourceHash(`---\nsource: ${hash}\n---\n\n# Page\n`), hash)
  assert.equal(sourceHash('# Page\n'), undefined)
  assert.equal(sourceHash('---\nsource: nope\n---\n'), undefined)
})

test('blobHash is the git blob hash and ignores CRLF', () => {
  assert.equal(blobHash('hello\n'), 'ce013625030ba8dba906f756967f9e9ca394464a')
  assert.equal(blobHash('hello\r\n'), blobHash('hello\n'))
})

test('translationState finds fresh, outdated and missing translations', () => {
  const source = 'English text\n'
  const fresh = `---\nsource: ${blobHash(source)}\n---\n\nРусский текст\n`
  const outdated = `---\nsource: ${'0'.repeat(40)}\n---\n\nРусский текст\n`
  assert.equal(translationState(source, undefined), 'missing')
  assert.equal(translationState(source, fresh), 'fresh')
  assert.equal(translationState(source, outdated), 'outdated')
})

test('renderPage adds warnings, removes the source and the site link', () => {
  const raw = '---\nsidebar: false\nsource: abc\n---\n\n<!-- site-link -->\nSite link\n<!-- /site-link -->\n\n# Привет\n'
  const page = renderPage(raw, 'ru/Page.md', () => undefined, { notices: ['Перевод устарел.'] })
  assert.equal(page.markdown, '---\nsidebar: false\n---\n\n::: warning\nПеревод устарел.\n:::\n\n# Привет\n')
})

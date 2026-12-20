// Copies the wikis in mods/ into generated/ for VitePress and returns the sidebars and locales.
// Each wiki is a git repository. master is the current version. A branch whose name
// starts with a digit (3.x, 4.x) is one more version. Other branches are not published.
// A translation is a branch lang/<lang>/<version>, where <version> is latest for master
// or the name of a version branch, for example lang/ru/latest and lang/ru/2.x.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { LANGUAGES } from './languages.mjs'

const ROOT = path.resolve(import.meta.dirname, '..')
const OUT = path.join(ROOT, 'generated')
const SECTIONS = 'mods' // ponytail: one folder of wikis, add a list when the non-mod wikis come
const IS_VERSION = /^\d/
const LANG_BRANCH = /^lang\/([a-z]{2,3}(?:-[A-Za-z0-9]+)?)\/(.+)$/
const HOME_TRANSLATION = /^Home\.([a-z]{2,3}(?:-[A-Za-z0-9]+)?)\.md$/
const SPECIAL = /^_(Sidebar|Footer|Header)\.md$/
const SITE_LINK = /<!-- site-link -->[\s\S]*?<!-- \/site-link -->[ \t]*(?:\r?\n)*/g
const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/

const git = (dir, ...args) => execFileSync('git', ['-C', dir, ...args], { maxBuffer: 1 << 30 })
const posix = (p) => p.split(path.sep).join('/')
const pageName = (file) => path.basename(file, '.md')
const outName = (file) => (pageName(file) === 'Home' ? path.join(path.dirname(file), 'index.md') : file)
const toLink = (file) => '/' + posix(file).replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
const titleOf = (md, fallback) => md.replace(/^```[\s\S]*?^```/gm, '').match(/^# (.+)$/m)?.[1].trim() ?? fallback
const stripSiteLink = (md) => md.replace(SITE_LINK, '')
export function blobHash(data) {
  const buf = Buffer.from(data.toString().replace(/\r\n/g, '\n'))
  return createHash('sha1').update(`blob ${buf.length}${String.fromCharCode(0)}`).update(buf).digest('hex')
}

// Applies a Markdown change only to text, not to inline code or fenced code blocks.
function outsideCode(md, change) {
  const code = /^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1\s*$|(`+)[^`\n]*\2/gm
  let out = ''
  let last = 0
  for (const m of md.matchAll(code)) {
    out += change(md.slice(last, m.index)) + m[0]
    last = m.index + m[0].length
  }
  return out + change(md.slice(last))
}

// Changes the GitHub wiki syntax [[image.gif|alt]], [[Page]] and [[Text|Page]] to Markdown.
// A space in a page name is a hyphen in the file name.
export function convertWikiLinks(md) {
  return outsideCode(md, (text) => text.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (all, a, b) => {
    if (/\.(png|jpe?g|gif|svg|webp)$/i.test(a.trim())) return `![${(b ?? '').replace(/^alt=/, '')}](${a.trim().replace(/^\//, '')})`
    return `[${a}](${(b ?? a).trim().replace(/ /g, '-')})`
  }))
}

// Rewrites the GitHub wiki links [text](Page#anchor) to relative .md links.
// lookup(target) returns the output path of the target page, or undefined for other links.
export function rewriteLinks(md, fromFile, lookup) {
  return outsideCode(md, (text) => text.replace(/\]\(([^)\s#]+)(#[^)\s]*)?\)/g, (all, target, anchor = '') => {
    const to = lookup(target)
    if (!to) return all
    const rel = posix(path.relative(path.dirname(fromFile), to))
    return `](${rel.startsWith('.') ? rel : './' + rel}${anchor})`
  }))
}

// Reads _Sidebar.md: a bold line or a heading starts a group, and each link is an item.
export function parseSidebar(md, linkOf) {
  const groups = []
  for (const line of md.split(/\r?\n/)) {
    const head = line.match(/^\s*(?:#+\s*|\*\*)(.+?)(?:\*\*)?\s*$/)
    const link = line.match(/\[([^\]]+)\]\(([^)#]+)/)
    if (link && linkOf(link[2])) {
      if (!groups.length) groups.push({ text: '', items: [] })
      groups.at(-1).items.push({ text: link[1], link: linkOf(link[2]) })
    } else if (head && !link) groups.push({ text: head[1], items: [] })
  }
  return groups.filter((g) => g.items.length)
}

// lang/ru/latest -> { lang: 'ru', version: 'latest' }. Other branches return undefined.
export function parseLangBranch(branch) {
  const m = branch.match(LANG_BRANCH)
  return m ? { lang: m[1], version: m[2] } : undefined
}

// The source hash of a translation is in its frontmatter: source: <git blob hash>.
export function sourceHash(md) {
  const fm = md.match(FRONTMATTER)?.[1] ?? ''
  return fm.match(/^source:\s*['"]?([0-9a-f]{40})['"]?\s*$/m)?.[1]
}

function splitFrontmatter(md) {
  const m = md.match(FRONTMATTER)
  return m ? { fm: m[1], body: md.slice(m[0].length).replace(/^\r?\n/, '') } : { fm: '', body: md }
}

function hasTitle(md) {
  return /^# /m.test(md.replace(/^```[\s\S]*?^```/gm, ''))
}

export function translationState(source, translated) {
  if (!translated) return 'missing'
  return sourceHash(translated.toString()) === blobHash(source) ? 'fresh' : 'outdated'
}

// Builds the Markdown of one generated page: keeps the frontmatter without source,
// rewrites links, adds the H1 and the warnings after the frontmatter.
export function renderPage(raw, out, lookup, { notices = [], searchFalse = false, title } = {}) {
  const { fm, body } = splitFrontmatter(stripSiteLink(raw))
  const fmLines = fm.split(/\r?\n/).map((line) => line.trimEnd())
    .filter((line) => line.trim() && !/^source\s*:/.test(line.trim()))
  if (searchFalse) fmLines.push('search: false')
  let md = rewriteLinks(convertWikiLinks(body), out, lookup)
  if (title && !hasTitle(md)) md = `# ${title}\n\n${md}`
  const head = fmLines.length ? `---\n${fmLines.join('\n')}\n---\n\n` : ''
  const warnings = notices.map((notice) => `::: warning\n${notice}\n:::\n\n`).join('')
  return { markdown: head + warnings + md, body: md }
}

// Returns the files of a branch: from the working tree when the branch is checked out,
// so that local edits show without a commit, and from git otherwise.
function readBranch(dir, branch, checkedOut) {
  const files = new Map()
  if (branch === checkedOut) {
    for (const f of git(dir, 'ls-files', '-z', '--cached', '--others', '--exclude-standard').toString().split('\0')) {
      if (f && fs.existsSync(path.join(dir, f))) files.set(f, fs.readFileSync(path.join(dir, f)))
    }
  } else {
    for (const f of git(dir, 'ls-tree', '-r', '-z', '--name-only', branch).toString().split('\0')) {
      if (f) files.set(f, git(dir, 'show', `${branch}:${f}`))
    }
  }
  return files
}

const langConfig = (code) => LANGUAGES[code] ?? { label: code.toUpperCase(), lang: code }
const langMessages = (code) => ({ ...LANGUAGES.en.messages, ...(LANGUAGES[code]?.messages ?? {}) })

function scanWiki(mod, dir) {
  let checkedOut
  try { checkedOut = git(dir, 'symbolic-ref', '-q', '--short', 'HEAD').toString().trim() } catch {}
  const branches = git(dir, 'for-each-ref', '--format=%(refname:short)', 'refs/heads').toString().split('\n').filter(Boolean)
  const versions = [
    { key: 'latest', branch: 'master', label: 'current', base: mod },
    ...branches.filter((b) => IS_VERSION.test(b))
      .sort((a, b) => b.localeCompare(a, 'en', { numeric: true }))
      .map((b) => ({ key: b, branch: b, label: b, base: path.join(mod, b) })),
  ]
  const versionKeys = new Set(versions.map((v) => v.key))
  const translations = new Map() // "lang/version" -> branch
  for (const branch of branches) {
    const t = parseLangBranch(branch)
    if (t && versionKeys.has(t.version)) translations.set(`${t.lang}/${t.version}`, branch)
  }
  return { mod, dir, checkedOut, versions, translations }
}

function buildWiki(w, langs) {
  const sidebars = {}
  const titles = {}
  const pagesByLang = {}
  const masterPages = {}
  const cache = new Map()
  const filesOf = (branch) => {
    if (!cache.has(branch)) cache.set(branch, readBranch(w.dir, branch, w.checkedOut))
    return cache.get(branch)
  }

  for (const code of langs) {
    const prefix = code === 'en' ? '' : `${code}/`
    const messages = langMessages(code)
    for (const v of w.versions) {
      const sourceFiles = filesOf(v.branch)
      const trBranch = code === 'en' ? undefined : w.translations.get(`${code}/${v.key}`)
      const trFiles = trBranch ? filesOf(trBranch) : new Map()
      const basePath = path.join(prefix, v.base)
      const pages = new Map() // page name -> output path
      for (const f of sourceFiles.keys()) {
        if (f.endsWith('.md') && !SPECIAL.test(path.basename(f))) {
          pages.set(pageName(f), path.join(basePath, outName(f)))
        }
      }
      if (v.key === 'latest') masterPages[code] = pages
      pagesByLang[code] ??= masterPages[code]
      const lookup = (target) => pages.get(target)
      const labels = new Map() // page name -> title of a fresh translation

      for (const [f, data] of sourceFiles) {
        if (SPECIAL.test(path.basename(f))) continue
        const out = f.endsWith('.md') ? pages.get(pageName(f)) : path.join(basePath, f)
        if (!f.endsWith('.md')) {
          writeFile(out, data)
          continue
        }

        const source = data.toString()
        let content = source
        const notices = []
        let fresh = false
        if (code !== 'en') {
          const tr = trFiles.get(f)
          const state = translationState(data, tr)
          if (state === 'fresh') {
            content = tr.toString()
            fresh = true
          } else {
            notices.push(messages[state])
          }
        }

        if (fresh) {
          const title = titleOf(content)
          if (title) labels.set(pageName(f), title)
        }
        if (v.key !== 'latest') {
          const current = masterPages[code].get(pageName(f)) ?? masterPages[code].get('Home')
          const rel = posix(path.relative(path.dirname(out), current))
          notices.push(messages.versionPage(v.label, rel.startsWith('.') ? rel : './' + rel))
        }

        const title = pageName(f) === 'Home' ? w.mod : pageName(f).replace(/-/g, ' ')
        const page = renderPage(content, out, lookup, {
          notices,
          searchFalse: v.key !== 'latest',
          title,
        })
        writeFile(out, page.markdown)
        if (v.key === 'latest' && pageName(f) === 'Home') titles[code] = titleOf(page.body, w.mod)
      }

      const sidebarFile = [...sourceFiles.keys()].find((f) => path.basename(f) === '_Sidebar.md')
      const trSidebar = [...trFiles.keys()].find((f) => path.basename(f) === '_Sidebar.md')
      const linkOf = (t) => pages.has(t) && toLink(pages.get(t))
      let groups
      if (trSidebar) {
        groups = parseSidebar(trFiles.get(trSidebar).toString(), linkOf)
      } else if (sidebarFile) {
        groups = parseSidebar(sourceFiles.get(sidebarFile).toString(), linkOf)
      } else {
        const items = [...pages].sort(([a], [b]) => (b === 'Home') - (a === 'Home') || a.localeCompare(b))
          .map(([name, out]) => ({
            text: name === 'Home' ? messages.home
              : code === 'en' ? name.replace(/-/g, ' ')
              : labels.get(name) ?? name.replace(/-/g, ' '),
            link: toLink(out),
          }))
        groups = [{ text: titles[code] ?? w.mod, items }]
      }
      if (w.versions.length > 1) {
        groups.unshift({
          text: messages.version,
          items: w.versions.map((x) => ({
            text: x.key === 'latest' ? messages.current : x.label,
            link: toLink(path.join(prefix, x.base, 'index.md')),
          })),
        })
      }
      sidebars[toLink(path.join(prefix, v.base, 'index.md'))] = groups
    }
  }

  return { titles, pages: pagesByLang, sidebars }
}

function writeFile(file, data) {
  const full = path.join(OUT, file)
  fs.mkdirSync(path.dirname(full), { recursive: true })
  fs.writeFileSync(full, data)
}

export function generate() {
  fs.rmSync(OUT, { recursive: true, force: true })
  const wikis = fs.readdirSync(path.join(ROOT, SECTIONS))
    .filter((mod) => fs.existsSync(path.join(ROOT, SECTIONS, mod, '.git'))) // a submodule that is not cloned has no .git
    .map((mod) => scanWiki(mod, path.join(ROOT, SECTIONS, mod)))

  const langSet = new Set(['en'])
  for (const w of wikis) for (const key of w.translations.keys()) langSet.add(key.split('/')[0])
  const homeTranslations = new Map()
  for (const file of fs.readdirSync(ROOT)) {
    const code = file.match(HOME_TRANSLATION)?.[1]
    if (code) {
      homeTranslations.set(code, path.join(ROOT, file))
      langSet.add(code)
    }
  }
  const order = (code) => Object.keys(LANGUAGES).indexOf(code)
  const langs = [...langSet].sort((a, b) => {
    const oa = order(a)
    const ob = order(b)
    return (oa < 0 ? Infinity : oa) - (ob < 0 ? Infinity : ob) || a.localeCompare(b)
  })

  const locales = { root: { label: LANGUAGES.en.label, lang: LANGUAGES.en.lang } }
  for (const code of langs) {
    if (code === 'en') continue
    const cfg = langConfig(code)
    locales[code] = {
      label: cfg.label,
      lang: cfg.lang,
      link: `/${code}/`,
      ...(cfg.description ? { description: cfg.description } : {}),
      ...(cfg.themeConfig ? { themeConfig: cfg.themeConfig } : {}),
    }
  }

  const sidebars = {}
  const built = wikis.map((w) => ({ mod: w.mod, ...buildWiki(w, langs) }))
  for (const w of built) Object.assign(sidebars, w.sidebars)

  const homeSource = fs.readFileSync(path.join(ROOT, 'Home.md'), 'utf8')
  const homeHash = blobHash(homeSource)
  for (const code of langs) {
    const messages = langMessages(code)
    const prefix = code === 'en' ? '' : `${code}/`
    const lookup = (target) => {
      const [mod, page = 'Home', ...more] = target.split('/')
      return more.length ? undefined : built.find((w) => w.mod === mod)?.pages[code]?.get(page)
    }
    let content = homeSource
    const notices = []
    if (code !== 'en') {
      const file = homeTranslations.get(code)
      if (!file) {
        notices.push(messages.missing)
      } else {
        const tr = fs.readFileSync(file, 'utf8')
        if (sourceHash(tr) === homeHash) content = tr
        else notices.push(messages.outdated)
      }
    }
    const page = renderPage(content, `${prefix}index.md`, lookup, { notices })
    writeFile(`${prefix}index.md`, page.markdown)
  }

  for (const code of langs) {
    const prefix = code === 'en' ? '' : `${code}/`
    sidebars[`/${prefix}`] = [{
      text: langMessages(code).mods,
      items: built.map((w) => ({
        text: w.titles[code] ?? w.titles.en ?? w.mod,
        link: toLink(path.join(prefix, w.mod, 'index.md')),
      })),
    }]
  }

  return { sidebars, locales }
}

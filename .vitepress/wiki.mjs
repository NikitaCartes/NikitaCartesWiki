// Copies the wikis in mods/ into generated/ for VitePress and returns the sidebar.
// Each wiki is a git repository. master is the current version. A branch whose name
// starts with a digit (3.x, 4.x) is one more version. Other branches are not published.
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')
const OUT = path.join(ROOT, 'generated')
const SECTIONS = 'mods' // ponytail: one folder of wikis, add a list when the non-mod wikis come
const IS_VERSION = /^\d/
const SPECIAL = /^_(Sidebar|Footer|Header)\.md$/

const git = (dir, ...args) => execFileSync('git', ['-C', dir, ...args], { maxBuffer: 1 << 30 })
const posix = (p) => p.split(path.sep).join('/')
const pageName = (file) => path.basename(file, '.md')
const outName = (file) => (pageName(file) === 'Home' ? path.join(path.dirname(file), 'index.md') : file)
const toLink = (file) => '/' + posix(file).replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
const titleOf = (md, fallback) => md.replace(/^```[\s\S]*?^```/gm, '').match(/^# (.+)$/m)?.[1].trim() ?? fallback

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

function buildWiki(mod, dir) {
  let checkedOut
  try { checkedOut = git(dir, 'symbolic-ref', '-q', '--short', 'HEAD').toString().trim() } catch {}
  const branches = git(dir, 'for-each-ref', '--format=%(refname:short)', 'refs/heads').toString().split('\n')
  const versions = [
    { branch: 'master', label: 'current', base: mod },
    ...branches.filter((b) => IS_VERSION.test(b))
      .sort((a, b) => b.localeCompare(a, 'en', { numeric: true }))
      .map((b) => ({ branch: b, label: b, base: path.join(mod, b) })),
  ]
  const sidebars = {}
  let modTitle = mod
  let masterPages
  for (const v of versions) {
    const files = readBranch(dir, v.branch, checkedOut)
    const pages = new Map() // wiki page name -> output path
    for (const f of files.keys()) if (f.endsWith('.md') && !SPECIAL.test(path.basename(f))) pages.set(pageName(f), path.join(v.base, outName(f)))
    const lookup = (target) => pages.get(target)
    if (v.branch === 'master') masterPages = pages

    for (const [f, data] of files) {
      if (SPECIAL.test(path.basename(f))) continue
      const out = f.endsWith('.md') ? pages.get(pageName(f)) : path.join(v.base, f)
      let body = data
      if (f.endsWith('.md')) {
        let md = rewriteLinks(convertWikiLinks(data.toString()), out, lookup)
        // The native wiki shows the page name as the title. VitePress shows only the # heading.
        if (!/^# /m.test(md.replace(/^```[\s\S]*?^```/gm, ''))) md = `# ${(pageName(f) === 'Home' ? mod : pageName(f)).replace(/-/g, ' ')}\n\n${md}`
        if (v.branch === 'master' && pageName(f) === 'Home') modTitle = titleOf(md, mod)
        if (v.branch !== 'master') {
          const current = masterPages.get(pageName(f)) ?? masterPages.get('Home')
          const rel = posix(path.relative(path.dirname(out), current))
          md = `---\nsearch: false\n---\n\n::: warning\nThis page is for version ${v.label}. See the [current version](${rel.startsWith('.') ? rel : './' + rel}).\n:::\n\n${md}`
        }
        body = md
      }
      fs.mkdirSync(path.dirname(path.join(OUT, out)), { recursive: true })
      fs.writeFileSync(path.join(OUT, out), body)
    }

    const sidebarFile = [...files.keys()].find((f) => path.basename(f) === '_Sidebar.md')
    const groups = sidebarFile
      ? parseSidebar(files.get(sidebarFile).toString(), (t) => pages.has(t) && toLink(pages.get(t)))
      : [{ text: modTitle, items: [...pages].sort(([a], [b]) => (b === 'Home') - (a === 'Home') || a.localeCompare(b))
          .map(([name, out]) => ({ text: name === 'Home' ? 'Home' : name.replace(/-/g, ' '), link: toLink(out) })) }]
    if (versions.length > 1) groups.unshift({ text: 'Version', items: versions.map((x) => ({ text: x.label, link: toLink(path.join(x.base, 'index.md')) })) })
    sidebars[toLink(path.join(v.base, 'index.md'))] = groups
  }
  return { title: modTitle, pages: masterPages, sidebars }
}

export function generate() {
  fs.rmSync(OUT, { recursive: true, force: true })
  const wikis = fs.readdirSync(path.join(ROOT, SECTIONS))
    .filter((mod) => fs.existsSync(path.join(ROOT, SECTIONS, mod, '.git'))) // a submodule that is not cloned has no .git
    .map((mod) => ({ mod, ...buildWiki(mod, path.join(ROOT, SECTIONS, mod)) }))

  // Home.md of this repository is the start page. Its links [EasyAuth](EasyAuth) and
  // [Changelog](EasyAuth/Changelog) go to the pages of the wikis.
  const lookup = (target) => {
    const [mod, page = 'Home', ...more] = target.split('/')
    return more.length ? undefined : wikis.find((w) => w.mod === mod)?.pages.get(page)
  }
  const home = fs.readFileSync(path.join(ROOT, 'Home.md'), 'utf8')
  fs.mkdirSync(OUT, { recursive: true })
  fs.writeFileSync(path.join(OUT, 'index.md'), rewriteLinks(home, 'index.md', lookup))

  return {
    '/': [{ text: 'Mods', items: wikis.map((w) => ({ text: w.title, link: toLink(path.join(w.mod, 'index.md')) })) }],
    ...Object.assign({}, ...wikis.map((w) => w.sidebars)),
  }
}

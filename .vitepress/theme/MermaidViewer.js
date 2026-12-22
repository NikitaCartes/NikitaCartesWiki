// Adds a fullscreen button to each Mermaid diagram.
const OPEN_ICON = '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="currentColor"><path fill-rule="evenodd" d="M3.72 3.72a.75.75 0 0 1 1.06 1.06L2.56 7h10.88l-2.22-2.22a.75.75 0 0 1 1.06-1.06l3.5 3.5a.75.75 0 0 1 0 1.06l-3.5 3.5a.75.75 0 1 1-1.06-1.06l2.22-2.22H2.56l2.22 2.22a.75.75 0 1 1-1.06 1.06l-3.5-3.5a.75.75 0 0 1 0-1.06l3.5-3.5z"/></svg>'
const CLOSE_ICON = '<svg viewBox="0 0 16 16" width="20" height="20" aria-hidden="true" fill="currentColor"><path fill-rule="evenodd" d="M3.72 3.72a.75.75 0 0 1 1.06 0L8 6.94l3.22-3.22a.75.75 0 1 1 1.06 1.06L9.06 8l3.22 3.22a.75.75 0 1 1-1.06 1.06L8 9.06l-3.22 3.22a.75.75 0 0 1-1.06-1.06L6.94 8 3.72 4.78a.75.75 0 0 1 0-1.06z"/></svg>'

let started = false
let scheduled = false
let dialog

function enhance() {
  for (const chart of document.querySelectorAll('.vp-doc .mermaid')) {
    if (chart.dataset.fullscreen || !chart.querySelector(':scope > svg')) continue
    chart.dataset.fullscreen = 'true'
    const view = document.createElement('div')
    view.className = 'mermaid-view'
    chart.before(view)
    view.append(chart)
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'mermaid-open'
    button.setAttribute('aria-label', 'Open diagram in fullscreen')
    button.title = 'Open diagram in fullscreen'
    button.innerHTML = OPEN_ICON
    button.addEventListener('click', () => openFullscreen(chart))
    view.append(button)
  }
}

function schedule() {
  if (scheduled) return
  scheduled = true
  requestAnimationFrame(() => {
    scheduled = false
    enhance()
  })
}

function getDialog() {
  if (dialog) return dialog
  dialog = document.createElement('dialog')
  dialog.className = 'mermaid-dialog'
  dialog.setAttribute('aria-label', 'Diagram')
  dialog.innerHTML = `<button type="button" class="mermaid-dialog-close" aria-label="Close diagram">${CLOSE_ICON}</button><div class="mermaid-dialog-content"></div>`
  dialog.querySelector('.mermaid-dialog-close').addEventListener('click', () => dialog.close())
  document.body.append(dialog)
  return dialog
}

function openFullscreen(chart) {
  const svg = chart.querySelector(':scope > svg')
  if (!svg) return
  const el = getDialog()
  const content = el.querySelector('.mermaid-dialog-content')
  content.replaceChildren(svg.cloneNode(true))
  content.scrollTop = 0
  content.scrollLeft = 0
  el.showModal()
}

export function setupMermaidViewer() {
  if (started || typeof document === 'undefined') return
  started = true
  new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true })
  enhance()
}

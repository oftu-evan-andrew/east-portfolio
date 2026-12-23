// Opens the built home page in headless Brave at several widths. Fails if the pictures touch the
// order card, or if anything is cut off at the side. Run after a build: npm run check:layout
import { spawn } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { preview } from 'vite'

const sleep = ms => new Promise(r => setTimeout(r, ms))
const server = await preview({ preview: { host: '127.0.0.1', port: 4199, strictPort: true } })
const profile = mkdtempSync(`${tmpdir()}/layout-`)
const browser = spawn(process.env.BROWSER_BIN ?? 'brave', ['--headless=new', '--disable-gpu', '--no-first-run',
  '--remote-debugging-port=9399', `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' })
const problems = []
try {
  let tab
  for (let i = 0; i < 60 && !tab; i++) {
    try { tab = (await (await fetch('http://127.0.0.1:9399/json')).json()).find(t => t.type === 'page') } catch { /* starting */ }
    if (!tab) await sleep(250)
  }
  if (!tab) throw new Error('the browser did not start')
  const ws = new WebSocket(tab.webSocketDebuggerUrl)
  await new Promise(r => { ws.onopen = r })
  const waiting = {}
  let id = 0
  ws.onmessage = e => { const m = JSON.parse(e.data); waiting[m.id]?.(m.result) }
  const send = (method, params = {}) => new Promise(r => { waiting[++id] = r; ws.send(JSON.stringify({ id, method, params })) })
  const run = async expression => (await send('Runtime.evaluate', { expression, returnByValue: true })).result?.value
  for (const width of [320, 360, 393, 430, 768, 896, 1280, 1600]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height: 850, deviceScaleFactor: 1, mobile: width < 800 })
    await send('Page.navigate', { url: 'http://127.0.0.1:4199/' })
    await sleep(1300)
    const gap = await run(`(() => { const box = s => [...document.querySelectorAll(s)].map(e => e.getBoundingClientRect())
      return box('.order')[0].top - Math.max(...box('.screens img').map(b => b.bottom)) })()`)
    if (!(gap >= 8)) problems.push(`${width}px: the pictures are ${gap}px from the order card, need at least 8`)
    const cut = await run(`[...document.querySelectorAll('img,svg,a,p,h1,h2,h3,button')].filter(e => !e.classList.contains('skip') && e.checkVisibility())
      .filter(e => { const b = e.getBoundingClientRect(); return b.width < 1 || b.left < -1 || b.right > document.documentElement.clientWidth + 1 })
      .map(e => e.alt || e.textContent.trim().slice(0, 40) || e.tagName).join(', ')`)
    if (cut !== '') problems.push(`${width}px: cut off or invisible: ${cut}`)
  }
  ws.close()
} finally {
  browser.kill()
  await new Promise(r => browser.exitCode !== null || browser.signalCode ? r() : browser.once('exit', r))
  await server.close()
  rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
}
if (problems.length) { console.error('Layout check FAILED:\n- ' + problems.join('\n- ')); process.exit(1) }
console.log('Layout check passed at 8 widths')

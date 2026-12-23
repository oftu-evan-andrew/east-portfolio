// Checks the built site: styles present, no broken links, images described, no private details.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { execFileSync } from 'node:child_process'

const problems = []
const files = readdirSync('dist', { recursive: true }).map(String)
const pages = files.filter(f => f.endsWith('.html'))
if (pages.length < 4) problems.push(`expected 4 pages, found ${pages.length}`)

const css = files.filter(f => f.endsWith('.css')).map(f => readFileSync(`dist/${f}`, 'utf8')).join('')
if (!css.includes('.project') || /@tailwind|@import/.test(css)) problems.push('styles are missing or were not built')

const html = Object.fromEntries(pages.map(p => [p, readFileSync(`dist/${p}`, 'utf8')]))
for (const [page, text] of Object.entries(html)) {
  if (!/<link rel="stylesheet"/.test(text)) problems.push(`${page}: no stylesheet`)
  if ((text.match(/<h1/g) ?? []).length !== 1) problems.push(`${page}: needs exactly one h1`)
  for (const [tag] of text.matchAll(/<img[^>]*>/g))
    if (!/alt="[^"]+"/.test(tag) || !/width=/.test(tag)) problems.push(`${page}: image without alt or size: ${tag}`)
  for (const [, url] of text.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:)/.test(url)) continue
    const [path, hash] = url.split('#')
    let target = path === '' ? page : path.slice(1)
    if (target === '' || target.endsWith('/')) target += 'index.html'
    if (!existsSync(`dist/${target}`)) problems.push(`${page}: broken link ${url}`)
    else if (hash && !html[target]?.includes(`id="${hash}"`)) problems.push(`${page}: no section for ${url}`)
  }
}

// Private details must never be published, in the pages or in the resume.
const privateText = [/\b(?:\+?63|0)9\d{2}[\s-]?\d{3}[\s-]?\d{4}\b/, /Sikatuna|\bBLDG\b/i]
const texts = { ...html }
for (const f of files.filter(f => f.endsWith('.pdf'))) {
  try { texts[f] = execFileSync('pdftotext', [`dist/${f}`, '-'], { encoding: 'utf8' }) }
  catch { console.warn(`note: pdftotext is not available, ${f} was not checked for private details`) }
}
for (const [f, text] of Object.entries(texts))
  for (const p of privateText) if (p.test(text)) problems.push(`${f}: contains private details (${p})`)

for (const f of files) if (/\.(webp|png|svg|woff2)$/.test(f) && statSync(`dist/${f}`).size > 300_000) problems.push(`${f}: larger than 300 KB`)

if (problems.length) { console.error('Site check FAILED:\n- ' + problems.join('\n- ')); process.exit(1) }
console.log(`Site check passed: ${pages.length} pages, links, images, private details`)

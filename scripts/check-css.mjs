// Fails if the built CSS was not processed by Tailwind (the site shipped unstyled once).
// Run after `npm run build`.
import { readdirSync, readFileSync } from 'node:fs'

const dir = 'dist/assets'
const css = readdirSync(dir).filter(f => f.endsWith('.css'))
  .map(f => readFileSync(`${dir}/${f}`, 'utf8')).join('\n')

const problems = []
if (/@tailwind|@theme/.test(css)) problems.push('raw Tailwind directives left in the output')
for (const c of ['px-4', 'flex-col', 'h-screen', 'bg-terminal-bg', 'bg-terminal-green', 'text-terminal-text',
  'text-terminal-white', 'text-terminal-muted', 'text-terminal-comment', 'text-terminal-blue',
  'text-terminal-amber', 'text-terminal-red'])
  if (!css.includes(`.${c}{`)) problems.push(`missing class .${c}`)

if (problems.length) {
  console.error('CSS check FAILED:\n- ' + problems.join('\n- '))
  process.exit(1)
}
console.log('CSS check passed')

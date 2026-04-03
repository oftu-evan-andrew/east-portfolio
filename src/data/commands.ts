import type { OutputLine, PageKey } from '../types'
import { ASCII_BANNER, OWNER, PROJECTS, SKILLS, SOCIAL_LINKS } from './portfolio'

// ─── Helpers ──────────────────────────────────────────────────────────────────

let idCounter = 0
const uid = () => `line-${++idCounter}-${Date.now()}`

const line = (content: string, animated = true): OutputLine => ({ id: uid(), type: 'text', content, animated })
const succ = (content: string, animated = true): OutputLine => ({ id: uid(), type: 'success', content, animated })
const err = (content: string, animated = true): OutputLine => ({ id: uid(), type: 'error', content, animated })
const warn = (content: string, animated = true): OutputLine => ({ id: uid(), type: 'warning', content, animated })
const info = (content: string, animated = true): OutputLine => ({ id: uid(), type: 'info', content, animated })
const ascii = (content: string): OutputLine => ({ id: uid(), type: 'ascii', content, animated: false })
const empty = (): OutputLine => ({ id: uid(), type: 'empty', content: '' })
const div = (): OutputLine => ({ id: uid(), type: 'divider', content: '─'.repeat(58) })
const socialLink = (label: string, url: string, value: string): OutputLine => ({ id: uid(), type: 'link', content: `${label.padEnd(10)} →  ${value}`, href: url, animated: true })

// ─── Page Output Builders ──────────────────────────────────────────────────────

export function buildHomeOutput(): OutputLine[] {
    return [
        ascii(ASCII_BANNER),
        empty(),
        succ(`  ${OWNER.name}  ·  ${OWNER.title}`),
        line(`${OWNER.location}  ·   ${OWNER.email}`),
        empty(),
        div(),
        info('  Welcome to my interactive terminal portfolio.'),
        line('  Navigate by typing commands.'),
        empty(),
        line('  Type  help   to see all available commands.'),
        line('  Type  about  to learn more about me.'),
        empty(),
    ]
}

export function buildAboutOutput(): OutputLine[] {
    return [
        empty(),
        succ('┌─[ ABOUT ME ]──────────────────────────────────────────┐'),
        empty(),
        line("  Hey! I'm Evan — a full-stack engineer obsessed with"),
        line('  continuous learning, systems programming, and building'),
        line('  scalable systems that actually hold up.'),
        empty(),
        line('  My time is split between .NET on the backend and'),
        line('  React TypeScript on the frontend. Most days I am'),
        line('  deep in a project or reading about something new.'),
        empty(),
        div(),
        info('  BACKGROUND'),
        line('  · Currently studying Computer Science'),
        line('  · Self-driven — learning by building real projects'),
        line('  · Focused on full-stack development and system design'),
        empty(),
        div(),
        info('  CURRENTLY'),
        line('  · Developing full-stack applications with .NET + React'),
        line('  · Learning as much as I can, as fast as I can'),
        line('  · Building towards scalable, production-grade systems'),
        empty(),
        succ('└───────────────────────────────────────────────────────┘'),
        empty(),
    ]
}

export function buildProjectsOutput(): OutputLine[] {
    const lines: OutputLine[] = [
        empty(),
        succ('┌─[ PROJECTS ]──────────────────────────────────────────┐'),
        empty(),
    ]

    PROJECTS.forEach((p, i) => {
        // const statusColor =
        //     p.status === 'live' ? '' :
        //         p.status === 'wip' ? '' : ''

        lines.push(info(`  [${String(i + 1).padStart(2, '0')}] ${p.name} - ${p.status.toUpperCase()}`))
        lines.push(line(`       ${p.description}`))
        lines.push(line(`       Stack: ${p.stack.join(' · ')}`))
        if (p.url) lines.push(line(`       Live:  ${p.url}`))
        if (p.repo) lines.push(line(`       Repo:  ${p.repo}`))
        lines.push(empty())
    })

    lines.push(div())
    lines.push(line('  Type  open <number>  to open a project link.'))
    lines.push(succ('└───────────────────────────────────────────────────────┘'))
    lines.push(empty())
    return lines
}

export function buildSkillsOutput(): OutputLine[] {
    const lines: OutputLine[] = [
        empty(),
        succ('┌─[ SKILLS ]────────────────────────────────────────────┐'),
        empty(),
    ]

    SKILLS.forEach(s => {
        lines.push(info(`  ${s.category.toUpperCase()}`))
        lines.push(line(`  └─ ${s.items.join('  ·  ')}`))
        lines.push(empty())
    })

    lines.push(div())
    lines.push(line('  Always learning. Opinions subject to change.'))
    lines.push(succ('└───────────────────────────────────────────────────────┘'))
    lines.push(empty())
    return lines
}

export function buildContactOutput(): OutputLine[] {
    return [
        empty(),
        succ('┌─[ CONTACT ]───────────────────────────────────────────┐'),
        empty(),
        line("  Let's build something. Reach me anywhere below:"),
        empty(),
        ...SOCIAL_LINKS.map(s => socialLink(s.label, s.url, s.value)),
        empty(),
        div(),
        line('  Response time: usually < 24h on email.'),
        warn('  DMs open on Facebook for quick questions.'),
        empty(),
        succ('└───────────────────────────────────────────────────────┘'),
        empty(),
    ]
}

export function buildHelpOutput(): OutputLine[] {
    const cmds: [string, string][] = [
        ['home', 'Return to the landing screen'],
        ['about', 'Who I am and what I do'],
        ['projects', 'Projects I\'ve built and shipped'],
        ['skills', 'Tech stack and tools I use'],
        ['contact', 'How to reach me'],
        ['clear', 'Clear the terminal output'],
        ['open <n>', 'Open project #n in a new tab'],
        ['whoami', 'A quick one-liner'],
        ['date', 'Current date/time'],
        ['help', 'Show this help text'],
    ]

    return [
        empty(),
        succ('┌─[ COMMANDS ]──────────────────────────────────────────┐'),
        empty(),
        ...cmds.map(([cmd, desc]) =>
            line(`  ${cmd.padEnd(18)} ${desc}`)
        ),
        empty(),
        div(),
        info('  Hint: use ↑↓ to cycle command history.'),
        info('  Hint: press Tab to autocomplete.'),
        empty(),
        succ('└───────────────────────────────────────────────────────┘'),
        empty(),
    ]
}

// ─── Command Executor ──────────────────────────────────────────────────────────

export const KNOWN_COMMANDS: string[] = [
    'home', 'about', 'projects', 'skills', 'contact', 'help', 'clear', 'whoami', 'date',
]

export interface CommandResult {
    output: OutputLine[]
    newPage?: PageKey
    shouldClear: boolean
}

export function executeCommand(raw: string): CommandResult {
    const trimmed = raw.trim().toLowerCase()
    const [cmd, ...args] = trimmed.split(/\s+/)

    switch (cmd) {
        case 'home':
            return { output: buildHomeOutput(), newPage: 'home', shouldClear: false }

        case 'about':
            return { output: buildAboutOutput(), newPage: 'about', shouldClear: false }

        case 'projects':
            return { output: buildProjectsOutput(), newPage: 'projects', shouldClear: false }

        case 'skills':
            return { output: buildSkillsOutput(), newPage: 'skills', shouldClear: false }

        case 'contact':
            return { output: buildContactOutput(), newPage: 'contact', shouldClear: false }

        case 'help':
            return { output: buildHelpOutput(), newPage: 'help', shouldClear: false }

        case 'clear':
            return { output: [], shouldClear: true }

        case 'whoami':
            return {
                output: [succ(`${OWNER.name} — ${OWNER.title}`)],
                shouldClear: false,
            }

        case 'date':
            return {
                output: [info(new Date().toLocaleString('en-PH', { timeZone: 'Asia/Manila', hour12: false }))],
                shouldClear: false,
            }

        case 'open': {
            const n = parseInt(args[0] ?? '', 10)
            if (isNaN(n) || n < 1 || n > PROJECTS.length) {
                return {
                    output: [err(`  open: invalid project number. Use 1–${PROJECTS.length}.`)],
                    shouldClear: false,
                }
            }
            const proj = PROJECTS[n - 1]
            const rawUrl = proj.url ?? proj.repo ?? null
            const url = rawUrl
                ? rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`
                : null
            if (!url) {
                return { output: [warn(`  ${proj.name} has no link available.`)], shouldClear: false }
            }
            window.open(url, '_blank')
            return { output: [succ(`  Opening ${proj.name}…`)], shouldClear: false }
        }

        case '':
            return { output: [], shouldClear: false }

        default:
            return {
                output: [
                    err(`  command not found: ${cmd}`),
                    line(`  Type  help  to see available commands.`),
                ],
                shouldClear: false,
            }
    }
}

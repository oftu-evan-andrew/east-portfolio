// ─── Command & Terminal Types ─────────────────────────────────────────────────

export type PageKey = 'home' | 'about' | 'projects' | 'skills' | 'contact' | 'help'

export type OutputLineType =
  | 'text'
  | 'success'
  | 'error'
  | 'warning'
  | 'info'
  | 'command'
  | 'ascii'
  | 'divider'
  | 'empty'
  | 'link'

export interface OutputLine {
  id: string
  type: OutputLineType
  content: string
  href?: string   // used by 'link' type
  animated?: boolean
  delay?: number
}

export interface HistoryEntry {
  id: string
  command: string
  output: OutputLine[]
  timestamp: Date
}

export interface TerminalState {
  history: HistoryEntry[]
  inputValue: string
  currentPage: PageKey
  isTyping: boolean
  commandHistory: string[]   // for ↑↓ navigation
  historyIndex: number
  suggestion: string
}

// ─── Portfolio Data Types ──────────────────────────────────────────────────────

export interface Project {
  name: string
  description: string
  stack: string[]
  url?: string
  repo?: string
  status: 'live' | 'wip' | 'archived'
}

export interface Skill {
  category: string
  items: string[]
}

export interface SocialLink {
  label: string
  url: string
  value: string
}
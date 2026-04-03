import { useState } from 'react'
import type { HistoryEntry } from '../../types'
import { OutputLineRow } from './OutputLine'
import { OWNER } from '../../data/portfolio'

interface CommandBlockProps {
  entry: HistoryEntry
}

const PROMPT_USER = OWNER.name.toLowerCase().replace(/\s+/g, '')
const PROMPT_HOST = 'portfolio'

export function CommandBlock({ entry }: CommandBlockProps) {
  // Track which output line index is currently being typed
  const [revealedUpTo, setRevealedUpTo] = useState(0)

  const handleLineDone = (idx: number) => {
    // Reveal the next line after current finishes
    setRevealedUpTo(prev => Math.max(prev, idx + 1))
  }

  return (
    <div className="animate-slideIn">
      {/* Command echo */}
      {entry.command && (
        <div className="flex items-center gap-2 mb-1">
          <span className="text-terminal-green crt-glow font-mono text-sm select-none">
            <span className="text-terminal-blue crt-glow-blue">{PROMPT_USER}</span>
            <span className="text-terminal-muted">@</span>
            <span className="text-terminal-green">{PROMPT_HOST}</span>
            <span className="text-terminal-muted">:~$ </span>
          </span>
          <span className="text-terminal-white font-mono text-sm">{entry.command}</span>
        </div>
      )}

      {/* Output lines — revealed sequentially */}
      <div>
        {entry.output.map((line, idx) => {
          // Only render lines up to revealedUpTo + 1 (current animating line)
          if (idx > revealedUpTo) return null

          return (
            <OutputLineRow
              key={line.id}
              line={line}
              onDone={() => handleLineDone(idx)}
            />
          )
        })}
      </div>
    </div>
  )
}

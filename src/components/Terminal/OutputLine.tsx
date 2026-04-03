import React, { useEffect } from 'react'
import type { OutputLine as OutputLineType } from '../../types'
import { TypingText } from './TypingText'

interface OutputLineProps {
  line: OutputLineType
  onDone?: () => void
}

const typeClass: Record<OutputLineType['type'], string> = {
  text: 'text-terminal-text',
  success: 'text-terminal-green crt-glow',
  error: 'text-terminal-red crt-glow-red',
  warning: 'text-terminal-amber crt-glow-amber',
  info: 'text-terminal-blue crt-glow-blue',
  link: 'text-terminal-blue crt-glow-blue',
  command: 'text-terminal-white',
  ascii: 'text-terminal-green crt-glow ascii-art',
  divider: 'text-terminal-muted',
  empty: '',
}

// ─── Instant lines (no animation) — call onDone immediately on mount ─────────
function InstantLine({ children, onDone, className }: {
  children: React.ReactNode
  onDone?: () => void
  className?: string
}) {
  useEffect(() => { onDone?.() }, []) // eslint-disable-line react-hooks/exhaustive-deps
  return <div className={className}>{children}</div>
}

// ─── Main component ───────────────────────────────────────────────────────────
export const OutputLineRow = React.memo(function OutputLineRow({ line, onDone }: OutputLineProps) {

  if (line.type === 'empty') {
    return <InstantLine onDone={onDone} className="h-[0.55em]">{null}</InstantLine>
  }

  if (line.type === 'divider') {
    return (
      <InstantLine onDone={onDone} className="text-terminal-comment font-mono text-xs my-0.5">
        {line.content}
      </InstantLine>
    )
  }

  if (line.type === 'ascii') {
    return (
      <InstantLine onDone={onDone}>
        <pre className="font-mono text-[0.58rem] sm:text-[0.68rem] leading-tight text-terminal-green crt-glow whitespace-pre select-none">
          {line.content}
        </pre>
      </InstantLine>
    )
  }

  // Clickable link line
  if (line.type === 'link') {
    return (
      <InstantLine onDone={onDone}>
        <a
          href={line.href}
          target="_blank"
          rel="noopener noreferrer"
          style={{ pointerEvents: 'auto', position: 'relative', zIndex: 30 }}
          className="font-mono text-sm leading-relaxed whitespace-pre-wrap break-words text-terminal-blue crt-glow-blue hover:underline hover:text-terminal-green cursor-pointer transition-colors block"
        >
          {line.content}
        </a>
      </InstantLine>
    )
  }

  const cls = `font-mono text-sm leading-relaxed whitespace-pre-wrap break-words ${typeClass[line.type]}`

  // Non-animated text line — show instantly, still advance chain
  if (!line.animated) {
    return <InstantLine onDone={onDone} className={cls}>{line.content}</InstantLine>
  }

  // Animated text line — type character by character, then call onDone
  return (
    <div className={cls}>
      <TypingText
        text={line.content}
        speed={6}
        animated={true}
        onDone={onDone}
      />
    </div>
  )
})
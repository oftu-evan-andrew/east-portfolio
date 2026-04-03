import React from 'react'
import { OWNER } from '../../data/portfolio'

const PROMPT_USER = OWNER.name.toLowerCase().replace(/\s+/g, '')
const PROMPT_HOST = 'portfolio'

interface CommandInputProps {
  value: string
  suggestion: string
  isTyping: boolean
  inputRef: React.RefObject<HTMLInputElement>
  onChange: (v: string) => void
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void
  onFocus?: () => void
}

export function CommandInput({
  value,
  suggestion,
  isTyping,
  inputRef,
  onChange,
  onKeyDown,
  onFocus,
}: CommandInputProps) {
  return (
    <div className="flex items-center font-mono text-sm">

      {/* ── Prompt ── */}
      <span className="shrink-0 select-none whitespace-nowrap">
        <span className="text-terminal-blue  crt-glow-blue">{PROMPT_USER}</span>
        <span className="text-terminal-muted">@</span>
        <span className="text-terminal-green crt-glow">{PROMPT_HOST}</span>
        <span className="text-terminal-muted">:~$&nbsp;</span>
      </span>

      {/*
       * ── Input area ──
       * The container holds both the invisible <input> (for key capture)
       * and a visual <span> that shows the text + cursor + ghost.
       * The input is rendered at zero-size so it doesn't push layout,
       * and the visual span is what users actually see.
       */}
      <span className="relative flex-1 inline-flex items-center">

        {/* Zero-size invisible input — sole purpose: capture keyboard events */}
        <input
          ref={inputRef}
          type="text"
          value={value}
          readOnly={isTyping}
          onChange={e => onChange(e.target.value)}
          onKeyDown={onKeyDown}
          onFocus={onFocus}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-label="Terminal input"
          style={{
            position: 'absolute',
            opacity: 0,
            width: '100%',
            height: '100%',
            top: 0,
            left: 0,
            caretColor: 'transparent',
            cursor: 'text',
          }}
        />

        {/* Visual display — typed text */}
        <span className="text-terminal-white whitespace-pre">{value}</span>

        {/* Blinking block cursor */}
        {!isTyping && (
          <span className="text-terminal-green crt-glow animate-blink select-none" aria-hidden>
            █
          </span>
        )}

        {/* Ghost autocomplete suggestion — shown after cursor */}
        {suggestion && !isTyping && (
          <span className="text-terminal-muted opacity-40 whitespace-pre" aria-hidden>
            {suggestion}
          </span>
        )}

      </span>
    </div>
  )
}
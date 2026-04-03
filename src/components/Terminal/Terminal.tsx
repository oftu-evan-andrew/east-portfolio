import { useEffect, useRef } from 'react'
import { useTerminal } from '../../hooks/useTerminal'
import { CommandBlock } from './CommandBlock'
import { CommandInput } from './CommandInput'

interface TerminalProps {
  onPageChange?: (page: string) => void
  simulateRef?: React.MutableRefObject<((cmd: string) => void) | null>
}

export function Terminal({ simulateRef }: TerminalProps) {
  const { state, inputRef, setInput, handleKeyDown, simulateCommand, focusInput } = useTerminal()
  const bottomRef = useRef<HTMLDivElement>(null)

  // Expose simulateCommand to NavBar via ref
  useEffect(() => {
    if (simulateRef) simulateRef.current = simulateCommand
  }, [simulateRef, simulateCommand])

  // Focus input on mount without scrolling
  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true })
  }, [])

  // Auto-scroll to bottom on new output
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [state.history])

  return (
    <div
      className="flex flex-col h-full"
      onClick={(e) => {
        const t = e.target as HTMLElement
        if (!t.closest('a, button')) focusInput()
      }}
    >
      {/* Output area */}
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-2 space-y-2">
        {state.history.map(entry => (
          <CommandBlock key={entry.id} entry={entry} />
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Divider */}
      <div className="h-px bg-terminal-border mx-4" />

      {/* Input area */}
      <div className="px-4 py-3">
        <CommandInput
          value={state.inputValue}
          suggestion={state.suggestion}
          isTyping={state.isTyping}
          inputRef={inputRef as React.RefObject<HTMLInputElement>}
          onChange={setInput}
          onKeyDown={handleKeyDown}
          onFocus={focusInput}
        />
      </div>
    </div>
  )
}
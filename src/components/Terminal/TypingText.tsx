import { useTypingEffect } from '../../hooks/useTypingEffect'

interface TypingTextProps {
  text:      string
  speed?:    number
  animated?: boolean
  onDone?:   () => void
  className?: string
}

export function TypingText({ text, speed = 10, animated = true, onDone, className }: TypingTextProps) {
  const { displayed, done } = useTypingEffect({ text, speed, enabled: animated, onDone })

  return (
    <span className={className}>
      {displayed}
      {/* Inline cursor only while this specific line is still typing */}
      {animated && !done && (
        <span
          aria-hidden
          className="inline-block w-[0.5em] h-[0.85em] bg-terminal-green align-middle ml-px animate-blink"
        />
      )}
    </span>
  )
}

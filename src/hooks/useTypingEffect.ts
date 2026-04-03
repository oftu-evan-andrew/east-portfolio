import { useState, useEffect, useRef } from 'react'

interface UseTypingEffectOptions {
  text:     string
  speed?:   number   // ms per character
  enabled?: boolean  // skip animation and show full text immediately
  onDone?:  () => void
}

export function useTypingEffect({
  text,
  speed   = 18,
  enabled = true,
  onDone,
}: UseTypingEffectOptions) {
  const [displayed, setDisplayed] = useState(enabled ? '' : text)
  const [done,      setDone]      = useState(!enabled)
  const onDoneRef = useRef(onDone)
  onDoneRef.current = onDone

  useEffect(() => {
    if (!enabled) {
      setDisplayed(text)
      setDone(true)
      return
    }

    setDisplayed('')
    setDone(false)

    if (!text) {
      setDone(true)
      onDoneRef.current?.()
      return
    }

    let i = 0
    const interval = setInterval(() => {
      i++
      setDisplayed(text.slice(0, i))
      if (i >= text.length) {
        clearInterval(interval)
        setDone(true)
        onDoneRef.current?.()
      }
    }, speed)

    return () => clearInterval(interval)
  }, [text, speed, enabled])

  return { displayed, done }
}

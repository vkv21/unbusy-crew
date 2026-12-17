import { useCallback, useEffect, useRef, useState } from 'react'

/** Cycles an index every `ms`; stops on `stop()` and when reduced motion is preferred. */
export function useAutoAdvance(count: number, enabled = true, ms = 5000) {
  const [active, setActive] = useState(0)
  const [running, setRunning] = useState(enabled)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!running || reduce.matches) return
    timer.current = window.setInterval(() => setActive((a) => (a + 1) % count), ms)
    return () => window.clearInterval(timer.current)
  }, [running, count, ms])

  const select = useCallback((i: number) => {
    setRunning(false)
    setActive(i)
  }, [])

  return { active, select }
}

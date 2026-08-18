import { useState, useRef, useEffect } from 'react'

import type { StopwatchSession } from '@/types/stopwatch/stopwatch-session'

export function useStopwatch() {
  const [elapsedTime, setElapsedTime] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [laps, setLaps] = useState<number[]>([])
  const [sessions, setSessions] = useState<StopwatchSession[]>([])

  const startedAt = useRef<number | null>(null)
  const sessionStartedAt = useRef<number | null>(null)
  const accumulatedTime = useRef(0)

  const getCurrentElapsedTime = () => {
    if (!startedAt.current) {
      return accumulatedTime.current
    }

    return accumulatedTime.current + (Date.now() - startedAt.current)
  }

  useEffect(() => {
    if (!isRunning) return

    let timeoutId: ReturnType<typeof setTimeout>

    const tick = () => {

      const elapsed = getCurrentElapsedTime()

      setElapsedTime(elapsed)

      timeoutId = setTimeout(tick, 10)
    }

    tick()

    return () => {
      clearTimeout(timeoutId)
    }
  }, [isRunning])  

  const start = () => {
    if (isRunning) return

    if (elapsedTime === 0) {
      sessionStartedAt.current = Date.now()
    }

    startedAt.current = Date.now()
    setIsRunning(true)
  }

  const pause = () => {
    if (!isRunning) return

    const elapsed = getCurrentElapsedTime()

    accumulatedTime.current = elapsed
    setElapsedTime(elapsed)
    setIsRunning(false)
  }

  const reset = () => {
    const elapsed = isRunning ? getCurrentElapsedTime() : elapsedTime
    
    if (elapsed > 0) {
      setSessions(prev => [...prev, {
        id: crypto.randomUUID(),
        startedAt: sessionStartedAt.current!,
        duration: elapsed,
        laps
      }])
    }

    setElapsedTime(0)
    setIsRunning(false)
    setLaps([])
    startedAt.current = null
    sessionStartedAt.current = null
    accumulatedTime.current = 0
  }

  const addLap = () => {
    if (!isRunning) return

    const elapsed = getCurrentElapsedTime()

    setLaps(prev => [...prev, elapsed])
  }

  return {
    elapsedTime,
    isRunning,
    laps,
    sessions,
    start,
    pause,
    reset,
    addLap
  }
}
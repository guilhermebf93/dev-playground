'use client'
import styles from './styles.module.scss'

import { useStopwatch } from '@/hooks/stopwatch/use-stopwatch'

import { StopwatchDisplay } from './components/StopwatchDisplay'
import { StopwatchControls } from './components/StopwatchControls'
import { LapTimes } from './components/LapTimes'
import { SessionHistory } from './components/SessionHistory'

export default function Stopwatch() {

  const {
    elapsedTime,
    isRunning,
    laps,
    sessions,
    start,
    pause,
    reset,
    addLap
  } = useStopwatch()

  return(
    <main>
      <h1>Stopwatch</h1>

      <div className={styles.stopwatch}>
        <section className={styles.stopwatchSection}>
          <StopwatchDisplay elapsedTime={elapsedTime} isRunning={isRunning} />
          <StopwatchControls 
            start={start} 
            pause={pause}
            reset={reset}
            addLap={addLap}
            isRunning={isRunning}
          />
        </section>
        <section className={styles.stopwatchSection}>
          <LapTimes laps={laps} />
          <SessionHistory sessions={sessions} />
        </section>
      </div>

    </main>
  )
}
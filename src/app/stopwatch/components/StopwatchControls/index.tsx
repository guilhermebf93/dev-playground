import styles from './styles.module.scss'

type StopwatchControlsProps = {
  isRunning: boolean,
  start: () => void;
  pause: () => void;
  reset: () => void;
  addLap: () => void;
}

export function StopwatchControls({ isRunning, start, pause, reset, addLap }: StopwatchControlsProps) {

  const toggleStartPause = () => !isRunning ? start() : pause()

  return(
    <div className={styles.controls}>
      <button
        onClick={toggleStartPause}
        className={styles.buttonStd}
      >
        {!isRunning ? 'Start' : 'Pause'}
      </button>      
      <button
        onClick={addLap}
        className={styles.buttonStd}
      >
        Lap
      </button>
      <button
        onClick={reset}
        className={styles.buttonStdDanger}
      >Reset</button>
    </div>
  )
}
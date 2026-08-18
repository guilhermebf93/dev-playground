import styles from './styles.module.scss'
import clsx from 'clsx'

import { formatTime } from '@/utils/stopwatch/format-time'

type StopwatchDisplayProps = {
  elapsedTime: number,
  isRunning: boolean
}

export function StopwatchDisplay({ elapsedTime, isRunning }: StopwatchDisplayProps) {

  const {
    miliseconds,
    seconds,
    minutes,
    hours
  } = formatTime(elapsedTime)

  return(
    <div className={clsx(
      styles.display,
      isRunning && styles.borderRunning
    )}>
      <span className={styles.elapsedTime}>
        {hours > 0 && hours + ':'}
        {minutes >= 10 ? minutes : '0' + minutes }
        :
        {seconds >= 10 ? seconds : '0' + seconds}
        <span className={styles.miliseconds}>
          {
            Math.floor(miliseconds / 10) < 10 ?
            '0' + Math.floor(miliseconds / 10) :
            Math.floor(miliseconds / 10)
          }
        </span>
      </span>

      <h5 className={clsx(
        styles.runningText,
        isRunning && styles.runningTextActive
      )}>
        {isRunning ? 'Running' : 'Paused'}
      </h5>
    </div>
  )
}
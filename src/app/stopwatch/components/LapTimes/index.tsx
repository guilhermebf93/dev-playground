'use client'
import styles from './styles.module.scss'

import { useState } from 'react'

import { formatTime } from '@/utils/stopwatch/format-time'

type LapTimesProps = {
  laps: number[]
}

export function LapTimes({ laps }: LapTimesProps) {
  const [isUsingLapTime, setIsUsingLapTime] = useState(true)
  
  const getLapTime = (index: number) => {
    const lapTime = laps[index]
    const previousLapTime = laps[index - 1] ?? 0
    return lapTime - previousLapTime
  }

  return(
    <section className={styles.lapTimes}>
      <h4>Lap Times</h4>

      <table className={styles.lapTable}>
        <thead>
          <tr>
            <th scope='col'>
              Lap
            </th>
            <th scope='col'>
              <button 
                type='button' 
                onClick={() => setIsUsingLapTime(!isUsingLapTime)}
                className={styles.toggleLapBtn}
              >
                {isUsingLapTime ? 'Lap Time' : 'Total Time'}
              </button>
            </th>
          </tr>
        </thead>
        <tbody>
          {laps.map((lap, index) => {
            const lapFormatted = isUsingLapTime ? formatTime(getLapTime(index)) : formatTime(lap)

            return(
            <tr key={index}>
              <td>{index + 1}</td>
              <td>
                {lapFormatted.hours > 0 && lapFormatted.hours + ':'}
                {lapFormatted.minutes >= 10 ? lapFormatted.minutes : '0' + lapFormatted.minutes}
                :
                {lapFormatted.seconds >= 10 ? lapFormatted.seconds : '0' + lapFormatted.seconds}
                :
                {lapFormatted.miliseconds >= 100 ? 
                  Math.floor(lapFormatted.miliseconds / 10) :
                  '0' + Math.floor(lapFormatted.miliseconds / 10)}
              </td>
            </tr>
          )})}
        </tbody>
      </table>
    </section>
  )
}
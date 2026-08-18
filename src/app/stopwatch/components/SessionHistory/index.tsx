'use client'
import styles from './styles.module.scss'

import { useState } from 'react'

import { formatTime } from '@/utils/stopwatch/format-time'
import type { StopwatchSession } from '@/types/stopwatch/stopwatch-session'

type SessionHistoryProps = {
  sessions: StopwatchSession[]
}

export function SessionHistory({ sessions }: SessionHistoryProps) {
  const [expandedSession, setExpandedSession] = useState<string | null>(null)

  return (
    <section className={styles.sessionHistory}>
      <h4>Session History</h4>

      <div className={styles.sessions}>
        {sessions.map(session => {
          const elapsedFormated = formatTime(session.duration)
          const isExpanded = expandedSession === session.id

          return(
            <div key={session.id} className={styles.session}>
              <div className={styles.sessionHeader}>
                <span>
                  {elapsedFormated.defaultFormat}
                </span>

                {session.laps.length > 0 && (
                  <button 
                    type='button'
                    onClick={() => setExpandedSession(isExpanded ? null : session.id)}
                  >
                    Laps
                  </button>
                )}
              </div>

              {isExpanded && (
                <div className={styles.laps}>
                  {session.laps.map((lap, index) => (
                    <div key={index}>
                      <span>Lap {index + 1}</span>
                      <span>{formatTime(lap).defaultFormat}</span>
                    </div>
                  ))}
                </div>
              )}

            </div>
          )
        })}
      </div>

    </section>
  )
}
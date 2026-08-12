import styles from './styles.module.scss'

import { clsx } from 'clsx'

import { ShieldX, ShieldAlert, ShieldCheck } from 'lucide-react'

type PasswordStrengthProps = {
  score: number
}

const strengthMap = [
  {
    title: 'Very Weak',
    description: 'This password is easy to guess.',
    color: '#ef4444',
    icon: ShieldX
  },
  {
    title: 'Weak',
    description: 'Consider adding more types.',
    color: '#f97316',
    icon: ShieldX
  },
  {
    title: 'Medium',
    description: 'Reasonable, but could be stronger.',
    color: '#facc15',
    icon: ShieldAlert
  },
  {
    title: 'Strong',
    description: 'Your password is strong.',
    color: '#84cc16',
    icon: ShieldCheck
  },
  {
    title: 'Very Strong',
    description: 'Excellent password.',
    color: '#22c55e',
    icon: ShieldCheck
  }
]

export function PasswordStrength ({ score }: PasswordStrengthProps) {

  const info = strengthMap[score - 1]
  const Icon = info.icon

  return (
    <div className={styles.passStrength}>
      <h5>Strength</h5>

      <div className={styles.title}>
        <Icon
          size={45}
          color={info.color}
        />
        <h4
          style={{ color: info.color }}
        >{info.title}</h4>
      </div>

      <div className={styles.bars}>
        {[1, 2, 3, 4, 5].map(level => (
          <span
            key={level}
            className={clsx(
              styles.bar,
              score >= level && styles.active
            )}
            style={{ backgroundColor: info.color }}
          />
        ))}
      </div>     

      <p>{info.description}</p>
    </div>
  )
}
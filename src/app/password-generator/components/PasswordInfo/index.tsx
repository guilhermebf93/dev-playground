import { PasswordStrength } from '../PasswordStrength'

import { passwordAnalysis } from '@/utils/password-generator/password-analysis'

type PasswordInfoProps = {
  password: string
}

export function PasswordInfo({ password }: PasswordInfoProps) {

  const analysis = passwordAnalysis(password)

  return(
    <section>
      <PasswordStrength score={analysis.score} />
    </section>
  )
}
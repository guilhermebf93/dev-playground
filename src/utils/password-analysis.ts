import { UPPER, LOWER, NUMBERS, SYMBOLS } from '@/constants/password-base'

type PasswordAnalysis = {
  score: number,
  entropy: number,
  charsetSize: number,
  crackTimeSeconds: number
}

export const validateChars = (pass: string, subStr: string) => {
    return [...subStr].some(char => pass.includes(char))
  }

function getCharsetSize(password: string) {
  let charsetSize = 0

  if (validateChars(password, UPPER)) charsetSize += UPPER.length
  if (validateChars(password, LOWER)) charsetSize += LOWER.length
  if (validateChars(password, NUMBERS)) charsetSize += NUMBERS.length
  if (validateChars(password, SYMBOLS)) charsetSize += SYMBOLS.length

  return charsetSize
}

const getPasswordStrength = (entropy: number) => {
  if (entropy < 40) return 1
  if (entropy <= 60) return 2
  if (entropy <= 80) return 3
  if (entropy <= 100) return 4
  return 5
}

export function passwordAnalysis (
  password: string
): PasswordAnalysis {

  const charsetSize = getCharsetSize(password)
  const entropy = password.length * Math.log2(charsetSize)

  const score = getPasswordStrength(entropy)
  

  const possibilities = charsetSize ** password.length
  const guessesPerSecond = 10 ** 10
  const crackTimeSeconds = possibilities / guessesPerSecond

  return {
    score,
    entropy,
    charsetSize,
    crackTimeSeconds
  }
}
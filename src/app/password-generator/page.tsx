'use client'
import styles from './styles.module.scss'

import { Copy, Check } from 'lucide-react'
import { UPPER, LOWER, NUMBERS, SYMBOLS } from '@/constants/password-base'
import { validateChars } from '@/utils/password-generator/password-analysis'

import { PasswordInfo } from './components/PasswordInfo'

import { useState} from 'react'

type GeneratorOptions = {
  length: number;
  useLower: boolean;
  useUpper: boolean;
  useNumbers: boolean;
  useSymbols: boolean;
}

type GeneratorResult = 
  | {
    success: true,
    password: string
  }
  | {
    success: false,
    message: string
  }

export default function PasswordGenerator() {
  const [ options, setOptions ] = useState<GeneratorOptions>({
    length: 12,
    useLower: true,
    useUpper: false,
    useNumbers: false,
    useSymbols: false
  })
  const [ password, setPassword ] = useState('')
  const [ message, setMessage ] = useState('')
  const [ copied, setCopied ] = useState(false)

  const getRandomIndex = (max: number) => {
    const array = new Uint32Array(1)

    crypto.getRandomValues(array)

    return array[0] % max
  }

  const shufflePass = (pass: string) => {
    const chars = pass.split('')

    for (let i = chars.length - 1; i > 0; i--) {
      const j = getRandomIndex(i + 1)
      ;[chars[i], chars[j]] = [chars[j], chars[i]]
    }

    return chars.join('')
  }

  

  const validatePass = (pass: string, options: GeneratorOptions) => {
    if (pass.length !== options.length) return false

    if (options.useLower && !validateChars(pass, LOWER)) return false
    if (options.useUpper && !validateChars(pass, UPPER)) return false
    if (options.useNumbers && !validateChars(pass, NUMBERS)) return false
    if (options.useSymbols && !validateChars(pass, SYMBOLS)) return false

    return true
  }

  const generatePassword = ( options: GeneratorOptions ): GeneratorResult => {
    let passBase = ''
    let password = ''
    let selectedSets = 0

    if (options.useLower) {
      passBase += LOWER
      password += LOWER[getRandomIndex(LOWER.length)]
      selectedSets ++
    }

    if (options.useUpper) {
      passBase += UPPER
      password += UPPER[getRandomIndex(UPPER.length)]
      selectedSets ++
    }

    if (options.useNumbers) {
      passBase += NUMBERS
      password += NUMBERS[getRandomIndex(NUMBERS.length)]
      selectedSets ++
    }

    if (options.useSymbols) {
      passBase += SYMBOLS
      password += SYMBOLS[getRandomIndex(SYMBOLS.length)]
      selectedSets ++
    }

    if (options.length < 4 || options.length > 64) {
      return {
        success: false,
        message: 'Select a valid length'
      }
    }

    if (selectedSets === 0) {
      return {
        success: false,
        message: 'Select at least one option'
      }
    }

    for (let i = selectedSets; i < options.length; i++){
      const newChar = passBase[getRandomIndex(passBase.length)]
      password += newChar
    }

    password = shufflePass(password)

    if (!validatePass(password, options)) {
      throw new Error('Bug ao gerar senha!')
    }

    return {
      success: true,
      password
    }
  }
  
  const handleClick = () => {
    const newPass = generatePassword(options)
    
    if (!newPass.success) {
      setPassword('')
      setMessage(newPass.message)
      return
    }

    setMessage('')
    setPassword(newPass.password)
  }

  const handleCopy = async () => {
    if (!password) return

    await navigator.clipboard.writeText(password)

    setCopied(true)

    setTimeout(() => setCopied(false), 2000)
  }

  return(
    <main>
      <section className={styles.container}>
        <h1>Password Generator</h1>

        <div className={styles.passGenerator}>
          <label htmlFor='length'>
            <span>Password Length: </span>
            <input
              type='number'
              id='length'
              min='4'
              max='64'
              value={options.length}
              onChange={(e) => setOptions(
                prev => ({
                  ...prev,
                  length: e.target.valueAsNumber
                })
              )}
            />
          </label>

          <label htmlFor='lowerCase'>
            <input
              type='checkbox'
              id='lowerCase'
              checked={options.useLower}
              onChange={(e) => setOptions(prev => ({
                ...prev,
                useLower: e.target.checked
              }))}
            />
            <span>Use Lowercase</span>
          </label>

          <label htmlFor='upperCase'>
            <input
              type='checkbox'
              id='upperCase'
              checked={options.useUpper}
              onChange={(e) => setOptions(prev => ({
                ...prev,
                useUpper: e.target.checked
              }))}
            />
            <span>Use Uppercase</span>
          </label>

          <label htmlFor='numbers'>
            <input
              type='checkbox'
              id='numbers'
              checked={options.useNumbers}
              onChange={(e) => setOptions(prev => ({
                ...prev,
                useNumbers: e.target.checked
              }))}
            />
            <span>Use Number</span>
          </label>

          <label htmlFor='symbols'>
            <input
              type='checkbox'
              id='symbols'
              checked={options.useSymbols}
              onChange={(e) => setOptions(prev => ({
                ...prev,
                useSymbols: e.target.checked
              }))}
            />
            <span>Use Symbols</span>
          </label>

          <button
            type='button'
            onClick={handleClick}
            className={styles.generateButton}
          >
            Generate Password
          </button>

          {message ? (
            <p>{message}</p>
          ) : (
            <p>Your Password:</p>
          )}

          <div className={styles.passwordResult}>

              <span className={styles.password}>
                {password || 'Generate a password'}
              </span>

              <button
                type='button'
                className={styles.copyButton}
                onClick={handleCopy}
                disabled={!password || copied}
              >
                {copied ? (
                  <>
                    <Check size={18} /> <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={18} /> <span>Copy</span>
                  </>
                )}
              </button>
          </div>

          <PasswordInfo password={password} />
            
        </div>      

        
      </section>
    </main>
  )
}
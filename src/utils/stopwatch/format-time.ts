

export function formatTime (msTime: number) {
  const miliseconds = msTime % 1000
  let seconds = Math.floor(msTime / 1000)
  let minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)

  if (seconds >= 60) seconds = seconds % 60
  if (minutes >= 60) minutes = minutes % 60

  const defaultFormat = `${hours > 0 ? hours + ':' : ''}${minutes >= 10 ? minutes : '0' + minutes}:${seconds >= 10 ? seconds : '0' + seconds}:${miliseconds >= 100 ?
      Math.floor(miliseconds / 10) :
      '0' + Math.floor(miliseconds / 10)
    }
  `
  
  return {
    miliseconds,
    seconds,
    minutes,
    hours,
    defaultFormat
  }
}
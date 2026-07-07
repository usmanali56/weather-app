export function cToF(celsius) {
  return celsius * (9 / 5) + 32
}

export function formatTemp(celsius, unit) {
  const value = unit === 'F' ? cToF(celsius) : celsius
  return `${Math.round(value)}°`
}

/** Simple deterministic hash so the same city name always yields the same mock weather. */
export function hashString(str) {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash)
}

export function formatDayLabel(date, index) {
  if (index === 0) return 'Today'
  return date.toLocaleDateString('en-US', { weekday: 'short' })
}

export function formatTime(date) {
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
}

export function formatLongDate(date) {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })
}

/** Maps a temperature to a position (0-1) along the gauge arc, clamped to a sensible range. */
export function tempToGaugeFraction(celsius) {
  const min = -10
  const max = 45
  const clamped = Math.min(Math.max(celsius, min), max)
  return (clamped - min) / (max - min)
}

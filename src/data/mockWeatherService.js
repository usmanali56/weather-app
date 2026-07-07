import { hashString } from '../utils/weatherUtils'

const CONDITIONS = [
  { main: 'Clear', description: 'clear sky' },
  { main: 'Clouds', description: 'scattered clouds' },
  { main: 'Rain', description: 'light rain' },
  { main: 'Drizzle', description: 'drizzle' },
  { main: 'Thunderstorm', description: 'thunderstorm' },
  { main: 'Snow', description: 'light snow' },
  { main: 'Mist', description: 'mist' },
]

const KNOWN_CITIES = {
  rawalpindi: { name: 'Rawalpindi', country: 'PK', baseTemp: 34 },
  islamabad: { name: 'Islamabad', country: 'PK', baseTemp: 32 },
  karachi: { name: 'Karachi', country: 'PK', baseTemp: 33 },
  lahore: { name: 'Lahore', country: 'PK', baseTemp: 36 },
  london: { name: 'London', country: 'GB', baseTemp: 18 },
  'new york': { name: 'New York', country: 'US', baseTemp: 24 },
  tokyo: { name: 'Tokyo', country: 'JP', baseTemp: 27 },
  dubai: { name: 'Dubai', country: 'AE', baseTemp: 40 },
}

function seededRandom(seed) {
  const x = Math.sin(seed) * 10000
  return x - Math.floor(x)
}

function buildCityProfile(cityInput) {
  const key = cityInput.trim().toLowerCase()
  const known = KNOWN_CITIES[key]
  const seed = hashString(key)

  if (known) {
    return { ...known, seed }
  }

  return {
    name: cityInput.trim().replace(/\b\w/g, (c) => c.toUpperCase()),
    country: '--',
    baseTemp: 15 + Math.round(seededRandom(seed) * 20),
    seed,
  }
}

function pickCondition(seed, offset) {
  const index = Math.floor(seededRandom(seed + offset) * CONDITIONS.length)
  return CONDITIONS[index]
}

/** Simulates realistic network latency so loading states are visible. */
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function getMockCurrentWeather(cityInput) {
  await delay(500)

  const key = cityInput.trim().toLowerCase()
  if (!key) {
    throw new Error('EMPTY_CITY')
  }
  if (key === 'nowhere' || key === 'asdf' || key === '404') {
    throw new Error('CITY_NOT_FOUND')
  }

  const profile = buildCityProfile(cityInput)
  const condition = pickCondition(profile.seed, 0)
  const tempVariance = seededRandom(profile.seed) * 6 - 3
  const temp = profile.baseTemp + tempVariance
  const now = Date.now() / 1000

  return {
    name: profile.name,
    sys: {
      country: profile.country,
      sunrise: now - 4 * 3600,
      sunset: now + 6 * 3600,
    },
    main: {
      temp,
      feels_like: temp + (seededRandom(profile.seed + 1) * 3 - 1.5),
      humidity: Math.round(30 + seededRandom(profile.seed + 2) * 55),
      pressure: Math.round(995 + seededRandom(profile.seed + 3) * 30),
    },
    wind: {
      speed: Math.round((1 + seededRandom(profile.seed + 4) * 8) * 10) / 10,
    },
    visibility: Math.round((4 + seededRandom(profile.seed + 5) * 6) * 1000),
    weather: [condition],
    dt: now,
  }
}

export async function getMockForecast(cityInput) {
  await delay(400)

  const profile = buildCityProfile(cityInput)
  const days = []

  for (let i = 0; i < 5; i++) {
    const date = new Date(Date.now() + i * 86400000)
    const condition = pickCondition(profile.seed, i + 10)
    const variance = seededRandom(profile.seed + i + 20) * 8 - 4
    const tempMax = profile.baseTemp + variance + 2
    const tempMin = profile.baseTemp + variance - 5

    days.push({
      date,
      weather: [condition],
      main: { temp_max: tempMax, temp_min: tempMin },
    })
  }

  return { list: days }
}

export async function getMockCurrentWeatherByCoords() {
  return getMockCurrentWeather('Rawalpindi')
}

export async function getMockForecastByCoords() {
  return getMockForecast('Rawalpindi')
}

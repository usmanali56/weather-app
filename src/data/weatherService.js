import {
  getMockCurrentWeather,
  getMockForecast,
  getMockCurrentWeatherByCoords,
  getMockForecastByCoords,
} from './mockWeatherService'

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
const HAS_LIVE_KEY = Boolean(API_KEY) && API_KEY !== 'your_api_key_here'
const BASE_URL = 'https://api.openweathermap.org/data/2.5'

/** True when a real OpenWeather API key has been configured in .env */
export const isLiveData = HAS_LIVE_KEY

async function fetchJson(url) {
  const response = await fetch(url)
  const data = await response.json()

  if (String(data.cod) === '404') {
    throw new Error('CITY_NOT_FOUND')
  }
  if (response.status >= 400) {
    throw new Error('WEATHER_FETCH_FAILED')
  }
  return data
}

/** Groups the API's 3-hour forecast entries into one summary per day. */
function aggregateForecastByDay(list) {
  const byDay = {}

  list.forEach((entry) => {
    const date = new Date(entry.dt * 1000)
    const dayKey = date.toDateString()

    if (!byDay[dayKey]) {
      byDay[dayKey] = {
        date,
        temps: [],
        middayWeather: entry.weather[0],
        middayDiff: Math.abs(date.getHours() - 13),
      }
    }

    byDay[dayKey].temps.push(entry.main.temp)

    const diff = Math.abs(date.getHours() - 13)
    if (diff < byDay[dayKey].middayDiff) {
      byDay[dayKey].middayDiff = diff
      byDay[dayKey].middayWeather = entry.weather[0]
    }
  })

  return Object.values(byDay)
    .slice(0, 5)
    .map((day) => ({
      date: day.date,
      weather: [day.middayWeather],
      main: {
        temp_max: Math.max(...day.temps),
        temp_min: Math.min(...day.temps),
      },
    }))
}

export async function getCurrentWeather(city) {
  if (!HAS_LIVE_KEY) return getMockCurrentWeather(city)

  const url = `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
  return fetchJson(url)
}

export async function getForecast(city) {
  if (!HAS_LIVE_KEY) return getMockForecast(city)

  const url = `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
  const data = await fetchJson(url)
  return { list: aggregateForecastByDay(data.list) }
}

export async function getCurrentWeatherByCoords(lat, lon) {
  if (!HAS_LIVE_KEY) return getMockCurrentWeatherByCoords(lat, lon)

  const url = `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
  return fetchJson(url)
}

export async function getForecastByCoords(lat, lon) {
  if (!HAS_LIVE_KEY) return getMockForecastByCoords(lat, lon)

  const url = `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
  const data = await fetchJson(url)
  return { list: aggregateForecastByDay(data.list) }
}

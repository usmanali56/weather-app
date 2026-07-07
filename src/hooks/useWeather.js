import { useCallback, useState } from 'react'
import {
  getCurrentWeather,
  getForecast,
  getCurrentWeatherByCoords,
  getForecastByCoords,
} from '../data/weatherService'

export default function useWeather() {
  const [current, setCurrent] = useState(null)
  const [forecast, setForecast] = useState(null)
  const [status, setStatus] = useState('idle')
  const [errorCode, setErrorCode] = useState(null)

  const searchCity = useCallback(async (city) => {
    setStatus('loading')
    setErrorCode(null)
    try {
      const [currentData, forecastData] = await Promise.all([
        getCurrentWeather(city),
        getForecast(city),
      ])
      setCurrent(currentData)
      setForecast(forecastData)
      setStatus('success')
      return currentData
    } catch (error) {
      setStatus('error')
      setErrorCode(error.message || 'UNKNOWN')
      return null
    }
  }, [])

  const searchByCoords = useCallback(async (lat, lon) => {
    setStatus('loading')
    setErrorCode(null)
    try {
      const [currentData, forecastData] = await Promise.all([
        getCurrentWeatherByCoords(lat, lon),
        getForecastByCoords(lat, lon),
      ])
      setCurrent(currentData)
      setForecast(forecastData)
      setStatus('success')
      return currentData
    } catch (error) {
      setStatus('error')
      setErrorCode(error.message || 'UNKNOWN')
      return null
    }
  }, [])

  return { current, forecast, status, errorCode, searchCity, searchByCoords }
}

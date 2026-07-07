import { useEffect, useState } from 'react'
import useWeather from './hooks/useWeather'
import useGeolocation from './hooks/useGeolocation'
import useLocalStorage from './hooks/useLocalStorage'
import { isLiveData } from './data/weatherService'
import SearchBar from './components/SearchBar'
import UnitToggle from './components/UnitToggle'
import RecentSearches from './components/RecentSearches'
import CurrentWeather from './components/CurrentWeather'
import ForecastStrip from './components/ForecastStrip'
import LoadingState from './components/LoadingState'
import ErrorState from './components/ErrorState'

const DEFAULT_CITY = 'Rawalpindi'
const MAX_RECENTS = 6

export default function App() {
  const { current, forecast, status, errorCode, searchCity, searchByCoords } = useWeather()
  const { locate, locating } = useGeolocation()
  const [unit, setUnit] = useLocalStorage('barograph-unit', 'C')
  const [recents, setRecents] = useLocalStorage('barograph-recents', [])

  useEffect(() => {
    searchCity(DEFAULT_CITY)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function handleSearch(city) {
    const result = await searchCity(city)
    if (result) {
      setRecents((prev) => {
        const next = [result.name, ...prev.filter((c) => c !== result.name)]
        return next.slice(0, MAX_RECENTS)
      })
    }
  }

  async function handleLocate() {
    const coords = await locate()
    if (coords) searchByCoords(coords.lat, coords.lon)
  }

  function removeRecent(city) {
    setRecents((prev) => prev.filter((c) => c !== city))
  }

  return (
    <div className="min-h-screen contour-bg" style={{ backgroundColor: '#0E1720' }}>
      <div className="max-w-lg mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display text-2xl text-cream tracking-tight">Barograph</h1>
            <p className="font-body text-xs text-cream-soft">Read the sky, city by city</p>
          </div>
          <UnitToggle unit={unit} onChange={setUnit} />
        </div>

        <SearchBar onSearch={handleSearch} onLocate={handleLocate} locating={locating} />
        <RecentSearches cities={recents} onSelect={handleSearch} onRemove={removeRecent} />

        {!isLiveData && (
          <p className="font-mono text-[11px] text-brass-soft/80 mt-3">
            Demo mode — showing generated sample data. Add a real API key in .env to go live.
          </p>
        )}

        <div className="bg-panel border border-cream-soft/10 rounded-2xl mt-6 p-6 shadow-lg shadow-black/20">
          {status === 'loading' && <LoadingState />}
          {status === 'error' && <ErrorState code={errorCode} />}
          {status === 'success' && current && (
            <>
              <CurrentWeather data={current} unit={unit} />
              {forecast && (
                <div className="mt-6 pt-6 border-t border-cream-soft/10">
                  <ForecastStrip days={forecast.list} unit={unit} />
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

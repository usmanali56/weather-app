# Barograph — A Weather App

A React + Vite + Tailwind CSS weather app styled like an instrument panel: a
barometer-style dial for the temperature, brass and marine-navy tones, and
readouts that look like they belong on real measuring instruments.

Ships with realistic **mock weather data** out of the box, so it runs
immediately with no API key. Swap in a real OpenWeatherMap key any time to
go live — no code changes required.

## Features

- Search weather by city
- Current temperature shown on an analog gauge, plus a "feels like" reading
- Humidity, wind speed, pressure, and visibility readouts
- Sunrise / sunset times
- 5-day forecast strip
- °C / °F toggle
- "Use my location" button (browser geolocation)
- Recent searches, saved automatically
- Friendly error state for city-not-found / failed requests
- Fully responsive, down to small mobile screens
- Respects `prefers-reduced-motion`

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`). The app loads
with generated sample data — try searching "London", "Tokyo", "Dubai", or any
other city name.

## Switching to real live weather data

1. Get a free API key at [openweathermap.org/api](https://openweathermap.org/api).
2. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
3. Paste your key into `.env`:
   ```
   VITE_OPENWEATHER_API_KEY=your_real_key_here
   ```
4. Restart `npm run dev`. The app automatically detects the key and switches
   from mock data to live OpenWeatherMap data — the "Demo mode" note
   disappears once it's live.

Never commit your real `.env` file — it's already excluded in `.gitignore`.

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
weather-app/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .env.example              # Copy to .env and add a real API key to go live
└── src/
    ├── main.jsx               # React entry point
    ├── index.css              # Tailwind + instrument-panel texture styles
    ├── App.jsx                 # App state: search, units, recents, geolocation
    ├── data/
    │   ├── weatherService.js   # Picks mock data or the real OpenWeatherMap API
    │   └── mockWeatherService.js # Deterministic sample data generator
    ├── hooks/
    │   ├── useWeather.js       # Fetches current + forecast, tracks status
    │   ├── useGeolocation.js   # Wraps the browser geolocation API
    │   └── useLocalStorage.js # Persists unit + recent searches
    ├── utils/
    │   └── weatherUtils.js     # Temp conversion, date formatting, gauge math
    └── components/
        ├── SearchBar.jsx
        ├── UnitToggle.jsx
        ├── RecentSearches.jsx
        ├── CurrentWeather.jsx
        ├── WeatherDial.jsx      # The analog gauge (signature visual)
        ├── WeatherIcon.jsx      # Line-icon set per weather condition
        ├── StatsRow.jsx
        ├── SunTimes.jsx
        ├── ForecastStrip.jsx
        ├── ForecastDay.jsx
        ├── LoadingState.jsx
        └── ErrorState.jsx
```

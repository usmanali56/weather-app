import WeatherIcon from './WeatherIcon'
import { formatDayLabel, formatTemp } from '../utils/weatherUtils'

export default function ForecastDay({ day, index, unit }) {
  const condition = day.weather[0]

  return (
    <div className="flex flex-col items-center gap-2 bg-panel-deep/50 border border-cream-soft/10 rounded-lg py-3 px-2 flex-1 min-w-[76px]">
      <span className="font-body text-xs text-cream-soft">{formatDayLabel(day.date, index)}</span>
      <div className="w-8 h-8 text-brass">
        <WeatherIcon condition={condition.main} />
      </div>
      <div className="flex items-baseline gap-1.5 font-mono text-xs">
        <span className="text-cream">{formatTemp(day.main.temp_max, unit)}</span>
        <span className="text-cream-soft/60">{formatTemp(day.main.temp_min, unit)}</span>
      </div>
    </div>
  )
}

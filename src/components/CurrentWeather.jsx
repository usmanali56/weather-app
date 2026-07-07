import WeatherDial from './WeatherDial'
import WeatherIcon from './WeatherIcon'
import StatsRow from './StatsRow'
import SunTimes from './SunTimes'
import { formatTemp, formatLongDate } from '../utils/weatherUtils'

export default function CurrentWeather({ data, unit }) {
  const condition = data.weather[0]

  return (
    <div>
      <div className="flex items-baseline justify-between mb-1">
        <h2 className="font-display text-2xl text-cream">
          {data.name}
          {data.sys?.country && data.sys.country !== '--' && (
            <span className="text-cream-soft text-base font-body ml-2">{data.sys.country}</span>
          )}
        </h2>
      </div>
      <p className="font-body text-sm text-cream-soft mb-6">{formatLongDate(new Date(data.dt * 1000))}</p>

      <div className="flex flex-col sm:flex-row items-center gap-6 mb-6">
        <div className="relative flex-shrink-0">
          <WeatherDial celsius={data.main.temp} />
          <div className="absolute inset-0 flex flex-col items-center justify-end pb-1">
            <span className="font-display text-4xl text-cream leading-none">
              {formatTemp(data.main.temp, unit)}
            </span>
          </div>
        </div>

        <div className="flex flex-col items-center sm:items-start gap-2">
          <div className="w-16 h-16 text-brass">
            <WeatherIcon condition={condition.main} />
          </div>
          <p className="font-body text-cream capitalize">{condition.description}</p>
          <p className="font-mono text-xs text-cream-soft">
            Feels like {formatTemp(data.main.feels_like, unit)}
          </p>
        </div>
      </div>

      <StatsRow data={data} />

      {data.sys?.sunrise && data.sys?.sunset && (
        <SunTimes sunrise={data.sys.sunrise} sunset={data.sys.sunset} />
      )}
    </div>
  )
}

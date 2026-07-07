import ForecastDay from './ForecastDay'

export default function ForecastStrip({ days, unit }) {
  return (
    <div>
      <h3 className="font-body text-xs uppercase tracking-wide text-cream-soft/70 mb-2">
        5-day forecast
      </h3>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {days.map((day, index) => (
          <ForecastDay key={day.date.toISOString()} day={day} index={index} unit={unit} />
        ))}
      </div>
    </div>
  )
}

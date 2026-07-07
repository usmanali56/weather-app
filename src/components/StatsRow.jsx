const READOUTS = [
  {
    key: 'humidity',
    label: 'Humidity',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
        <path d="M12 3s6 6.5 6 11a6 6 0 1 1-12 0c0-4.5 6-11 6-11z" />
      </svg>
    ),
    format: (data) => `${data.main.humidity}%`,
  },
  {
    key: 'wind',
    label: 'Wind',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
        <path d="M3 8h9a3 3 0 1 0-3-3M3 16h13a3 3 0 1 1-3 3M3 12h16a2.5 2.5 0 1 0-2.5-2.5" />
      </svg>
    ),
    format: (data) => `${data.wind.speed} m/s`,
  },
  {
    key: 'pressure',
    label: 'Pressure',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v4l3 2" />
      </svg>
    ),
    format: (data) => `${data.main.pressure} hPa`,
  },
  {
    key: 'visibility',
    label: 'Visibility',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
        <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    format: (data) => `${(data.visibility / 1000).toFixed(1)} km`,
  },
]

export default function StatsRow({ data }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {READOUTS.map((readout) => (
        <div
          key={readout.key}
          className="bg-panel-deep/50 border border-cream-soft/10 rounded-lg px-3 py-2.5"
        >
          <div className="flex items-center gap-1.5 text-cream-soft/70 text-[11px] font-body uppercase tracking-wide mb-1">
            {readout.icon}
            {readout.label}
          </div>
          <div className="font-mono text-cream text-base">{readout.format(data)}</div>
        </div>
      ))}
    </div>
  )
}

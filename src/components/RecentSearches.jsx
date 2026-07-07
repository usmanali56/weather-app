export default function RecentSearches({ cities, onSelect, onRemove }) {
  if (cities.length === 0) return null

  return (
    <div className="flex flex-wrap gap-2 mt-3">
      {cities.map((city) => (
        <div
          key={city}
          className="group flex items-center gap-1.5 bg-panel-deep/50 border border-cream-soft/15
                     rounded-full pl-3 pr-1.5 py-1 text-xs font-body text-cream-soft"
        >
          <button
            onClick={() => onSelect(city)}
            className="ib-focus hover:text-brass transition-colors"
          >
            {city}
          </button>
          <button
            onClick={() => onRemove(city)}
            aria-label={`Remove ${city} from recent searches`}
            className="ib-focus opacity-0 group-hover:opacity-100 hover:text-warn transition-opacity w-4 h-4 flex items-center justify-center"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      ))}
    </div>
  )
}

import { useState } from 'react'

export default function SearchBar({ onSearch, onLocate, locating }) {
  const [value, setValue] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = value.trim()
    if (!trimmed) return
    onSearch(trimmed)
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <div className="flex-1 relative">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cream-soft"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="11" cy="11" r="7" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Search a city…"
          aria-label="Search city"
          className="ib-focus w-full bg-panel-deep/60 border border-cream-soft/20 focus:border-brass
                     rounded-md text-cream placeholder:text-cream-soft/50 font-body text-sm
                     py-2.5 pl-9 pr-3 transition-colors"
        />
      </div>
      <button
        type="submit"
        className="ib-focus bg-brass text-panel-deep font-body font-semibold text-sm px-4 rounded-md
                   hover:bg-brass-soft active:translate-y-px transition-all"
      >
        Search
      </button>
      <button
        type="button"
        onClick={onLocate}
        aria-label="Use my current location"
        title="Use my current location"
        disabled={locating}
        className="ib-focus border border-cream-soft/20 hover:border-brass rounded-md px-3
                   text-cream-soft hover:text-brass transition-colors disabled:opacity-50"
      >
        <svg
          className={`w-4 h-4 ${locating ? 'animate-pulse' : ''}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
        </svg>
      </button>
    </form>
  )
}

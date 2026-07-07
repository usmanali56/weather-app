const MESSAGES = {
  CITY_NOT_FOUND: "Couldn't find that city. Check the spelling and try again.",
  EMPTY_CITY: 'Enter a city name to search.',
  WEATHER_FETCH_FAILED: "Couldn't reach the weather service. Try again in a moment.",
  UNKNOWN: 'Something went wrong. Try again.',
}

export default function ErrorState({ code }) {
  return (
    <div className="flex flex-col items-center justify-center py-14 text-center">
      <svg
        className="w-8 h-8 text-warn mb-3"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="12" cy="12" r="9" />
        <line x1="12" y1="8" x2="12" y2="13" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
      <p className="font-body text-sm text-cream-soft max-w-xs">
        {MESSAGES[code] || MESSAGES.UNKNOWN}
      </p>
    </div>
  )
}

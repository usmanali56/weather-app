const ICONS = {
  Clear: (props) => (
    <svg viewBox="0 0 48 48" fill="none" {...props}>
      <circle cx="24" cy="24" r="9" stroke="currentColor" strokeWidth="2" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <line
          key={deg}
          x1="24"
          y1="6"
          x2="24"
          y2="11"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          transform={`rotate(${deg} 24 24)`}
        />
      ))}
    </svg>
  ),
  Clouds: (props) => (
    <svg viewBox="0 0 48 48" fill="none" {...props}>
      <path
        d="M14 32a7 7 0 0 1-1-13.9A9 9 0 0 1 30 15a7.5 7.5 0 0 1 4 14.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M13 32h21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  Rain: (props) => (
    <svg viewBox="0 0 48 48" fill="none" {...props}>
      <path
        d="M14 26a7 7 0 0 1-1-13.9A9 9 0 0 1 30 9a7.5 7.5 0 0 1 4 14.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M13 26h21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {[18, 24, 30].map((x) => (
        <line
          key={x}
          x1={x}
          y1="31"
          x2={x - 2}
          y2="39"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      ))}
    </svg>
  ),
  Drizzle: (props) => (
    <svg viewBox="0 0 48 48" fill="none" {...props}>
      <path
        d="M14 26a7 7 0 0 1-1-13.9A9 9 0 0 1 30 9a7.5 7.5 0 0 1 4 14.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M13 26h21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {[18, 24, 30].map((x) => (
        <line
          key={x}
          x1={x}
          y1="31"
          x2={x}
          y2="35"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      ))}
    </svg>
  ),
  Thunderstorm: (props) => (
    <svg viewBox="0 0 48 48" fill="none" {...props}>
      <path
        d="M14 24a7 7 0 0 1-1-13.9A9 9 0 0 1 30 7a7.5 7.5 0 0 1 4 14.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M13 24h21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M25 27l-5 8h5l-3 7 8-10h-5l3-5z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  ),
  Snow: (props) => (
    <svg viewBox="0 0 48 48" fill="none" {...props}>
      <path
        d="M14 24a7 7 0 0 1-1-13.9A9 9 0 0 1 30 7a7.5 7.5 0 0 1 4 14.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M13 24h21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {[18, 24, 30].map((x) => (
        <g key={x} transform={`translate(${x} 34)`}>
          <line x1="0" y1="-4" x2="0" y2="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="-3.5" y1="-2" x2="3.5" y2="2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="-3.5" y1="2" x2="3.5" y2="-2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  ),
  Mist: (props) => (
    <svg viewBox="0 0 48 48" fill="none" {...props}>
      {[16, 22, 28].map((y) => (
        <line
          key={y}
          x1="8"
          y1={y}
          x2="40"
          y2={y}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      ))}
    </svg>
  ),
}

export default function WeatherIcon({ condition, className = 'w-full h-full' }) {
  const Icon = ICONS[condition] || ICONS.Clouds
  return <Icon className={className} />
}

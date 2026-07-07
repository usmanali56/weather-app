import { formatTime } from '../utils/weatherUtils'

export default function SunTimes({ sunrise, sunset }) {
  return (
    <div className="flex items-center justify-center gap-8 text-cream-soft font-mono text-xs mt-4">
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-brass">
          <path d="M12 2v4M4.93 10.93l1.41 1.41M2 18h2M20 18h2M17.66 12.34l1.41-1.41M22 18a10 10 0 0 0-20 0" />
          <line x1="6" y1="18" x2="18" y2="18" />
        </svg>
        <span>{formatTime(new Date(sunrise * 1000))}</span>
      </div>
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-frost">
          <path d="M17 18a5 5 0 0 0-10 0" />
          <line x1="12" y1="9" x2="12" y2="2" />
          <line x1="4.22" y1="10.22" x2="5.64" y2="11.64" />
          <line x1="1" y1="18" x2="3" y2="18" />
          <line x1="21" y1="18" x2="23" y2="18" />
          <line x1="18.36" y1="11.64" x2="19.78" y2="10.22" />
          <line x1="23" y1="22" x2="1" y2="22" />
        </svg>
        <span>{formatTime(new Date(sunset * 1000))}</span>
      </div>
    </div>
  )
}

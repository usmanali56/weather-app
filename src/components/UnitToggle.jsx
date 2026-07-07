export default function UnitToggle({ unit, onChange }) {
  return (
    <div className="flex items-center gap-1 font-mono text-xs">
      {['C', 'F'].map((u) => (
        <button
          key={u}
          onClick={() => onChange(u)}
          aria-pressed={unit === u}
          className={`ib-focus w-7 h-7 rounded-full border transition-colors ${
            unit === u
              ? 'bg-brass text-panel-deep border-brass font-semibold'
              : 'border-cream-soft/30 text-cream-soft hover:border-brass hover:text-brass'
          }`}
        >
          °{u}
        </button>
      ))}
    </div>
  )
}

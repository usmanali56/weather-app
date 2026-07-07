import { tempToGaugeFraction } from '../utils/weatherUtils'

function polarToCartesian(cx, cy, r, angleInDegrees) {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180
  return {
    x: cx + r * Math.cos(angleInRadians),
    y: cy + r * Math.sin(angleInRadians),
  }
}

function describeArc(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, endAngle)
  const end = polarToCartesian(cx, cy, r, startAngle)
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1'
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`
}

const ARC_SEGMENTS = [
  { start: -90, end: -30, color: '#5EC8D8' },
  { start: -30, end: 30, color: '#F2C878' },
  { start: 30, end: 90, color: '#D9695B' },
]

export default function WeatherDial({ celsius }) {
  const fraction = tempToGaugeFraction(celsius)
  const needleAngle = -90 + fraction * 180

  return (
    <svg viewBox="0 0 200 120" className="w-full max-w-[220px]">
      {ARC_SEGMENTS.map((seg) => (
        <path
          key={seg.start}
          d={describeArc(100, 100, 80, seg.start, seg.end)}
          stroke={seg.color}
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
          opacity="0.85"
        />
      ))}

      {[-90, -60, -30, 0, 30, 60, 90].map((deg) => {
        const outer = polarToCartesian(100, 100, 88, deg)
        const inner = polarToCartesian(100, 100, 80, deg)
        return (
          <line
            key={deg}
            x1={inner.x}
            y1={inner.y}
            x2={outer.x}
            y2={outer.y}
            stroke="#B9C2C9"
            strokeWidth="1.5"
          />
        )
      })}

      <line
        className="needle"
        x1="100"
        y1="100"
        x2="100"
        y2="28"
        stroke="#F2EFE6"
        strokeWidth="2.5"
        strokeLinecap="round"
        style={{ transform: `rotate(${needleAngle}deg)` }}
      />
      <circle cx="100" cy="100" r="5" fill="#E8A33D" />
    </svg>
  )
}

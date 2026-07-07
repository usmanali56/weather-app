export default function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center py-14 text-cream-soft">
      <svg
        className="w-8 h-8 animate-spin text-brass mb-3"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M12 2a10 10 0 1 0 10 10" strokeLinecap="round" />
      </svg>
      <p className="font-body text-sm">Reading the instruments…</p>
    </div>
  )
}

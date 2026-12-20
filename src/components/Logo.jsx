export default function Logo({ className = '', markOnly = false, tone = 'currentColor' }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 48 48"
        aria-hidden="true"
        className="h-9 w-9 shrink-0 md:h-10 md:w-10"
        fill="none"
        stroke={tone}
        strokeWidth="1.1"
      >
        <circle cx="24" cy="24" r="17" strokeOpacity="0.85" />
        <ellipse cx="24" cy="24" rx="17" ry="7" strokeOpacity="0.5" />
        <ellipse cx="24" cy="24" rx="7" ry="17" strokeOpacity="0.5" />
        <path d="M7 24h34" strokeOpacity="0.35" />
        <path d="M11 12c7 5 19 5 26 0" strokeOpacity="0.3" />
        <path d="M11 36c7-5 19-5 26 0" strokeOpacity="0.3" />
        <path d="M9 30c9-13 20-16 30-9" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="39" cy="21" r="1.6" fill={tone} stroke="none" />
        <circle cx="9" cy="30" r="1.6" fill={tone} stroke="none" />
      </svg>
      {!markOnly && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[1.45rem] font-semibold tracking-[0.16em] md:text-[1.6rem]">
            ALIKARI
          </span>
          <span className="mt-1 text-[8.5px] font-medium uppercase tracking-[0.34em] opacity-70">
            Import &amp; Export
          </span>
        </span>
      )}
    </span>
  )
}

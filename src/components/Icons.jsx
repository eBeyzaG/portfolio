const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export function ArrowUpRight({ className = '' }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true" {...base}>
      <path d="M5 11 11 5M5.6 5H11v5.4" />
    </svg>
  )
}

export function MailMark({ className = '' }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true" {...base}>
      <rect x="1.75" y="3.25" width="12.5" height="9.5" rx="1.5" />
      <path d="m2.5 4.75 5.5 4 5.5-4" />
    </svg>
  )
}

export function Chevron({ className = '' }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true" {...base}>
      <path d="m4 6 4 4 4-4" />
    </svg>
  )
}

export function ArrowLeft({ className = '' }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true" {...base}>
      <path d="M10 3 5 8l5 5M5 8h7" />
    </svg>
  )
}

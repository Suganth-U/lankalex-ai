export function BrandMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect width="32" height="32" rx="7" fill="var(--maroon)" />
      <rect x="8" y="7" width="3" height="18" rx="1.5" fill="var(--saffron)" />
      <rect x="14" y="9" width="10" height="2.5" rx="1.25" fill="var(--on-maroon)" />
      <rect x="14" y="14.75" width="10" height="2.5" rx="1.25" fill="var(--on-maroon)" />
      <rect x="14" y="20.5" width="6" height="2.5" rx="1.25" fill="var(--on-maroon)" />
    </svg>
  )
}

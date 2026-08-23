type Props = {
  className?: string
}

/** OE monogram used in the header and as the site mark. */
export function Logo({ className = '' }: Props) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      aria-hidden
      focusable="false"
    >
      <rect width="32" height="32" rx="8" className="fill-accent" />
      <circle
        cx="11.4"
        cy="16"
        r="6.15"
        fill="none"
        className="stroke-accent-fg"
        strokeWidth="2.15"
      />
      <path
        d="M16.4 9.3h8.1M16.4 16h6.5M16.4 22.7h8.1"
        fill="none"
        className="stroke-accent-fg"
        strokeWidth="2.15"
        strokeLinecap="square"
      />
    </svg>
  )
}

/**
 * The clinic mark, redrawn as vector from the physical signboard: a red medical
 * cross with a dark swoosh sweeping through it (the "C" of Care).
 *
 * Drawn rather than cropped from the board photo so it stays sharp at every
 * size and can sit on any background.
 */
export function LogoMark({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="Dr. Zaid's Homeo Care"
      focusable="false"
    >
      {/* Medical cross */}
      <path
        d="M24 6h16v18h18v16H40v18H24V40H6V24h18z"
        fill="var(--red)"
      />
      {/* Swoosh — the dark arc that cuts across the cross on the board. */}
      <path
        d="M47 44c-6 7-15 10-23 7C15 48 10 39 11 30c.6-5.5 3.6-10 8-13-3 3.6-4.4 8-3.8 12.4 1.2 8.6 9 14.6 17.6 13.4 5-.7 9.3-3.6 11.9-7.6z"
        fill="#2b2b2b"
      />
    </svg>
  );
}

/**
 * Full lockup: mark plus the wordmark as it is set on the signboard.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={className} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.7rem' }}>
      <LogoMark size={38} />
      <span style={{ display: 'grid', lineHeight: 1 }}>
        <span
          style={{
            fontFamily: 'var(--serif)',
            fontWeight: 600,
            fontSize: '1.12rem',
            letterSpacing: '-0.015em',
            color: 'var(--red)',
          }}
        >
          Dr. ZAID&rsquo;S
        </span>
        <span
          style={{
            fontFamily: 'var(--sans)',
            fontSize: '0.63rem',
            fontWeight: 600,
            letterSpacing: '0.26em',
            textTransform: 'uppercase',
            color: 'var(--ink-faint)',
            marginTop: '0.22rem',
          }}
        >
          Homeo Care
        </span>
      </span>
    </span>
  );
}

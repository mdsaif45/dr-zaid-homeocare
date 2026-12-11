/**
 * The clinic's logo, taken from the physical signboard rather than redrawn:
 * the red cross with its dark swoosh and the "Dr.ZAID'S / HOMEO CARE" lockup,
 * cut from the board's white centre panel with the white made transparent.
 *
 * Using the real artwork keeps the website, the board outside the chamber and
 * the printed material identical — patients recognise the sign they walked
 * past. The assets live in public/img (logo-360/720, mark-64/192/512).
 */

const BASE = import.meta.env.BASE_URL;

/** The cross mark on its own — favicon, footer, tight spaces. */
export function LogoMark({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <img
      className={className}
      src={`${BASE}img/mark-192.png`}
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
      decoding="async"
    />
  );
}

/**
 * Full lockup as on the board. Height drives size so it lines up with the
 * header row; width follows the artwork's ~4.25:1 ratio.
 */
export function Logo({ height = 40, className }: { height?: number; className?: string }) {
  return (
    <img
      className={className}
      src={`${BASE}img/logo-360.png`}
      srcSet={`${BASE}img/logo-360.png 360w, ${BASE}img/logo-720.png 720w`}
      sizes={`${Math.round(height * 4.25)}px`}
      height={height}
      width={Math.round(height * 4.25)}
      alt="Dr. ZAID'S Homeo Care"
      style={{ display: 'block', height, width: 'auto' }}
    />
  );
}

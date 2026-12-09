/**
 * Line illustrations for the conditions list.
 *
 * Drawn as a consistent set — single weight, rounded caps, same 24-unit box —
 * because the approved draft used emoji here, which reads as placeholder art
 * and renders differently on every platform.
 */

const paths: Record<string, React.ReactNode> = {
  // Skin — a leaf over textured skin surface.
  skin: (
    <>
      <path d="M5 19c0-6 4-11 11-12 1.5 4-1 12-7 13-2 .3-4-.4-4-1z" />
      <path d="M16 7c-4 2.5-6.5 6-7.5 10" />
    </>
  ),
  // Hair — strands falling from a scalp line.
  hair: (
    <>
      <path d="M4 9c2.5-3.5 5.5-5 8-5s5.5 1.5 8 5" />
      <path d="M7 11c0 3-1 5-2 7M12 11.5c.3 3.2 0 5.5-.6 7.5M17 11c.2 3 1 5 2 6.5" />
    </>
  ),
  // Lungs — airway and two lobes.
  lungs: (
    <>
      <path d="M12 3v8" />
      <path d="M12 8c0-1.5-1-2.5-2.5-2.5S7 7 6.5 9c-.6 2.4-1 4.6-1 6.5 0 2 1 3 2.5 3 2.5 0 4-2 4-4.5z" />
      <path d="M12 8c0-1.5 1-2.5 2.5-2.5S17 7 17.5 9c.6 2.4 1 4.6 1 6.5 0 2-1 3-2.5 3-2.5 0-4-2-4-4.5z" />
    </>
  ),
  // Stomach — organ outline.
  stomach: (
    <>
      <path d="M9 3v4.5c0 1.5-.8 2-2 2.8-2 1.2-3 3-3 5.2 0 3 2.2 5.5 5.5 5.5 4 0 6-2.5 6.5-5.5.4-2.3 1-3.5 2.5-4" />
      <path d="M9 7.5h4" />
    </>
  ),
  // Thyroid — butterfly-shaped gland.
  thyroid: (
    <>
      <path d="M12 8v5" />
      <path d="M12 9c-1-1.6-2.6-2.6-4.3-2.6C5.6 6.4 4 8 4 10.4c0 3 2 5.6 4.4 5.6 2 0 3.6-1.6 3.6-4z" />
      <path d="M12 9c1-1.6 2.6-2.6 4.3-2.6 2.1 0 3.7 1.6 3.7 4 0 3-2 5.6-4.4 5.6-2 0-3.6-1.6-3.6-4z" />
    </>
  ),
  // Women's health — Venus symbol.
  women: (
    <>
      <circle cx="12" cy="8.5" r="5" />
      <path d="M12 13.5V21M9 18h6" />
    </>
  ),
  // Child — small figure.
  child: (
    <>
      <circle cx="12" cy="6" r="3" />
      <path d="M12 9v7M12 11.5 8 14M12 11.5 16 14M10 21l2-5 2 5" />
    </>
  ),
  // Joint — bone with a hinge.
  joint: (
    <>
      <path d="M6 4c1.8 0 2.8 1.2 2.8 2.6 0 1-.5 1.6-.5 2.4l3.2 3.2" />
      <path d="M18 20c-1.8 0-2.8-1.2-2.8-2.6 0-1 .5-1.6.5-2.4l-3.2-3.2" />
      <circle cx="12" cy="12" r="2.2" />
    </>
  ),
  // Migraine — head with radiating pain.
  migraine: (
    <>
      <path d="M8.5 20v-2.5a6 6 0 1 1 7-5.8" />
      <path d="M15.5 20v-3" />
      <path d="M18 5.5 20.5 4M19 9h2.5M17.5 12.5l2 1.5" />
    </>
  ),
  // Piles — seated comfort / cushion.
  piles: (
    <>
      <path d="M4 16c0-2.8 3.6-5 8-5s8 2.2 8 5-3.6 4.5-8 4.5S4 18.8 4 16z" />
      <path d="M9 11V6.5a3 3 0 0 1 6 0V11" />
    </>
  ),
};

export function ConditionIcon({ name, size = 30 }: { name: string; size?: number }) {
  const art = paths[name];
  if (!art) return null;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {art}
    </svg>
  );
}

import { useEffect, useRef, useState } from 'react';

/**
 * The ECG trace that runs across the clinic's physical signboard, reused here
 * as the site's connective element: it divides sections, and draws itself as
 * the reader scrolls past.
 *
 * This is the one motif the whole design hangs on, so it is a real SVG path
 * rather than a border — the stroke-dash draw is what makes the page feel
 * authored instead of assembled from cards.
 */

/** One heartbeat cycle: flat baseline, P wave, QRS spike, T wave. */
const BEAT = 'h22 q4 0 6-7 t6 7 h14 l5-3 4 26 6-44 5 24 3-3 h16 q5 0 7-6 t7 6 h24';

function buildTrace(beats: number): string {
  let d = 'M0 40';
  for (let i = 0; i < beats; i += 1) d += BEAT;
  return d;
}

interface EcgDividerProps {
  /** Number of heartbeat cycles to tile across the width. */
  beats?: number;
  /** Stroke colour; defaults to the brand red. */
  color?: string;
  className?: string;
}

/**
 * A horizontal ECG rule that draws itself once scrolled into view.
 */
export function EcgDivider({ beats = 10, color = 'var(--red)', className }: EcgDividerProps) {
  const ref = useRef<SVGSVGElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDrawn(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const width = beats * 125;

  return (
    <svg
      ref={ref}
      className={className}
      viewBox={`0 0 ${width} 80`}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      style={{ width: '100%', height: 'clamp(38px, 6vw, 64px)', overflow: 'visible' }}
    >
      {/* Flat baseline behind the trace, so the rule reads as a line even before it draws. */}
      <line x1="0" y1="40" x2={width} y2="40" stroke="var(--rule)" strokeWidth="1.5" />
      <path
        d={buildTrace(beats)}
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        style={{
          strokeDasharray: 4000,
          strokeDashoffset: drawn ? 0 : 4000,
          transition: 'stroke-dashoffset 2.4s cubic-bezier(0.35, 0, 0.15, 1)',
        }}
      />
    </svg>
  );
}

/**
 * The hero's live trace: a single beat sweeping on a loop, with a pulse dot
 * riding the path. Used once, large, as the hero's backdrop.
 */
export function EcgLive({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1250 80"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <line x1="0" y1="40" x2="1250" y2="40" stroke="currentColor" strokeWidth="1" opacity="0.18" />
      <path
        id="ecg-live-path"
        d={buildTrace(10)}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        opacity="0.55"
      />
      <circle r="4.5" fill="var(--red)">
        <animateMotion dur="7s" repeatCount="indefinite" rotate="auto">
          <mpath href="#ecg-live-path" />
        </animateMotion>
        <animate
          attributeName="opacity"
          values="0;1;1;0"
          keyTimes="0;0.04;0.96;1"
          dur="7s"
          repeatCount="indefinite"
        />
      </circle>
    </svg>
  );
}

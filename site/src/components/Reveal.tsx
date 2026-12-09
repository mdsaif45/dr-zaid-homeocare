import { useEffect, useRef, type ReactNode, type ElementType } from 'react';

/**
 * Reveals its children once scrolled into view.
 *
 * One shared IntersectionObserver per mount rather than a scroll listener, and
 * it unobserves after firing — the animation is one-way, so there is nothing to
 * keep watching. Honours prefers-reduced-motion by showing content immediately.
 */
export function Reveal({
  children,
  delay = 0,
  as: Tag = 'div',
  className = '',
}: {
  children: ReactNode;
  /** Stagger, in milliseconds. */
  delay?: number;
  as?: ElementType;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('is-in');
      return;
    }

    // Anything already on screen at mount (the hero, above the fold) is shown
    // immediately: animating it in would be a flash of blank page on load, and
    // it would stay hidden entirely if the observer never ran.
    const box = el.getBoundingClientRect();
    if (box.top < window.innerHeight) {
      el.classList.add('is-in');
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-in');
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`.trim()}
      style={{ '--reveal-delay': `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </Tag>
  );
}

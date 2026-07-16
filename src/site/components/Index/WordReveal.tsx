import { useEffect, useRef, useState, type ElementType } from 'react';

interface WordRevealProps {
  text: string;
  as?: 'p' | 'h2' | 'span';
  className?: string;
  style?: React.CSSProperties;
  staggerMs?: number;
}

// Renders a string and reveals it word by word as it enters view,
// each word transitioning from grey to off-white.
export const WordReveal = ({
  text,
  as = 'p',
  className,
  style,
  staggerMs = 90,
}: WordRevealProps) => {
  const raw = typeof text === 'string' ? text : '';
  const words = raw.split(/\s+/).filter(Boolean);

  const [element, setElement] = useState<HTMLElement | null>(null);
  const [revealedCount, setRevealedCount] = useState(0);
  const hasRun = useRef(false);

  useEffect(() => {
    if (!element || words.length === 0) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) {
      setRevealedCount(words.length);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasRun.current) {
          hasRun.current = true;
          words.forEach((_, i) => {
            setTimeout(() => setRevealedCount(c => Math.max(c, i + 1)), i * staggerMs);
          });
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(element);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [element, raw, staggerMs]);

  const Tag = as as ElementType;

  return (
    <Tag
      ref={setElement as never}
      className={className}
      style={style}
    >
      {words.map((word, i) => (
        <span
          key={`w-${i}`}
          className='reveal-word'
          data-revealed={i < revealedCount ? 'true' : 'false'}
        >
          {word}
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
};

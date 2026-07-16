import { useEffect, useRef, useState } from 'react';

interface Principle {
  numeral: string;
  title: string;
  phrase: string;
}

const PRINCIPLES: Principle[] = [
  {
    numeral: '01',
    title: 'Move care upstream',
    phrase:
      'We back prevention, behavior change, and better sensing, the daily habits and earlier signals that compound into decades of better outcomes long before a clinic visit is needed.',
  },
  {
    numeral: '02',
    title: 'Treat the whole person',
    phrase:
      'We fund teams rebuilding how clinical and behavioral care reach people, integrated and accessible, designed around the whole person rather than a single visit code or symptom.',
  },
  {
    numeral: '03',
    title: 'Underwrite in decades',
    phrase:
      'We write first checks where the work is hardest to underwrite, with partner-grade attention and the patience to be useful long before a Series A is on the table.',
  },
];

const PrincipleRow = ({
  principle,
  index,
}: {
  principle: Principle;
  index: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      id={`index-approach-principle-${index}`}
      ref={ref}
      className='py-12 lg:py-16'
    >
      <div className='flex items-baseline gap-6'>
        <span
          className='text-accent shrink-0'
          style={{
            fontSize: 'clamp(20px, 2vw, 26px)',
            fontWeight: 500,
            letterSpacing: '0',
          }}
        >
          {principle.numeral}
        </span>
        <h3
          className='text-default'
          style={{
            fontSize: 'clamp(22px, 2.4vw, 30px)',
            fontWeight: 500,
            lineHeight: 1.2,
            letterSpacing: '-0.01em',
          }}
        >
          {principle.title}
        </h3>
      </div>

      {/* Orange underline expands left to right on enter */}
      <div
        id={`index-approach-underline-${index}`}
        aria-hidden='true'
        className='mt-8 h-px bg-accent origin-left'
        style={{
          transform: inView ? 'scaleX(1)' : 'scaleX(0)',
          transition: 'transform 900ms cubic-bezier(0.22, 0.61, 0.36, 1)',
        }}
      />

      {/* Larger companion phrase fades in */}
      <p
        className='mt-8 max-w-[60ch] text-muted'
        style={{
          fontSize: 'clamp(16px, 1.5vw, 19px)',
          lineHeight: 1.5,
          letterSpacing: '0',
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(8px)',
          transition:
            'opacity 700ms ease 200ms, transform 700ms ease 200ms',
        }}
      >
        {principle.phrase}
      </p>
    </div>
  );
};

export const ApproachSection = () => {
  return (
    <section
      id='index-approach-section'
      className='relative w-full bg-canvas border-t border-default overflow-hidden'
      style={{ paddingTop: '112px', paddingBottom: '112px' }}
    >
      {/* Oversized low-contrast watermark heading */}
      <span
        aria-hidden='true'
        className='pointer-events-none select-none absolute -top-2 left-0 w-full text-strong/[0.04] whitespace-nowrap'
        style={{
          fontSize: 'clamp(120px, 22vw, 320px)',
          fontWeight: 500,
          letterSpacing: '-0.03em',
          lineHeight: 1,
        }}
      >
        Approach
      </span>

      <div
        id='index-approach-inner'
        className='relative z-10 w-full max-w-[1100px] mx-auto px-6 md:px-12 lg:px-16'
      >
        <p
          className='max-w-[52ch] text-default mt-24 lg:mt-40'
          style={{
            fontSize: 'clamp(18px, 1.8vw, 22px)',
            lineHeight: 1.5,
            letterSpacing: '-0.005em',
          }}
        >
          An early-stage firm with a long horizon. We partner with founders when conviction matters more than traction, then stay close with the capital, network, and operating support to build care that is proactive and interconnected rather than fragmented and reactive.
        </p>

        <div
          id='index-approach-principles'
          className='mt-16 lg:mt-24 divide-y divide-[rgb(var(--border-default))] border-t border-default'
        >
          {PRINCIPLES.map((principle, i) => (
            <PrincipleRow key={principle.numeral} principle={principle} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

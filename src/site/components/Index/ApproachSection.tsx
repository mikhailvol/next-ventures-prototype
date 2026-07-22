import { useEffect, useRef, useState } from 'react';

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export const ApproachSection = () => {
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = scrollTrackRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) {
      setProgress(1);
      return;
    }

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const viewH = window.innerHeight;
        const scrollable = rect.height - viewH;
        if (scrollable <= 0) return;
        const raw = -rect.top / scrollable;
        setProgress(clamp01(raw));
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Smooth ease with a slight overshoot for energy
  const t = clamp01(progress);
  const smooth = t < 0.5
    ? 4 * t * t * t
    : 1 - Math.pow(-2 * t + 2, 3) / 2;

  // Health: starts at far left edge, converges to center
  // At t=0: translateX(-420px) translateY(-90px) rotate(-3deg)
  // At t=1: translateX(0) translateY(0) rotate(0)
  const healthX = -420 * (1 - smooth);
  const healthY = -90 * (1 - smooth);
  const healthRotate = -3 * (1 - smooth);

  // Care: starts at far right edge, slightly lower, converges to center
  const careX = 420 * (1 - smooth);
  const careY = 90 * (1 - smooth);
  const careRotate = 3 * (1 - smooth);

  // Cards scale down slightly as they approach center
  const cardScale = 1 - 0.04 * smooth;

  // Glow intensity increases as cards get closer
  const glowOpacity = smooth * 0.6;

  // Both cards fade out in the last 15%
  const mergeT = clamp01((t - 0.85) / 0.15);
  const cardOpacity = 1 - mergeT;

  // Convergence: hidden until the last 15%, then fades in
  const convOpacity = mergeT;
  const convScale = 0.88 + 0.12 * mergeT;

  return (
    <>
      {/* Intro section with watermark */}
      <section
        id='index-approach-section'
        className='relative w-full bg-canvas border-t border-default overflow-hidden'
        style={{ paddingTop: '112px', paddingBottom: '0px' }}
      >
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

        <div className='relative z-10 w-full max-w-[1100px] mx-auto px-6 md:px-12 lg:px-16'>
          <p
            className='max-w-[52ch] text-default mt-24 lg:mt-40'
            style={{
              fontSize: 'clamp(18px, 1.8vw, 22px)',
              lineHeight: 1.5,
              letterSpacing: '-0.005em',
            }}
          >
            We sit at the intersection of companies that empower consumers to direct their own care and companies that work with providers, payors, and pharma to improve the health of the broader population.
          </p>
        </div>
      </section>

      {/* Convergence scroll track */}
      <div
        ref={scrollTrackRef}
        id='index-approach-scroll-track'
        className='relative bg-canvas'
        style={{ height: '280vh' }}
      >
        <div className='sticky top-0 h-screen flex items-center justify-center overflow-hidden'>
          {/* Ambient glow that intensifies as cards approach */}
          <div
            aria-hidden='true'
            className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full'
            style={{
              width: '400px',
              height: '400px',
              background: 'radial-gradient(circle, rgb(var(--accent)) 0%, transparent 70%)',
              opacity: glowOpacity,
              filter: 'blur(80px)',
              pointerEvents: 'none',
            }}
          />

          {/* Vertical center hairline */}
          <div
            aria-hidden='true'
            className='absolute left-1/2 top-0 bottom-0 w-px bg-strong/10'
            style={{ transform: 'translateX(-0.5px)' }}
          />

          {/* Health card — far left */}
          <div
            id='index-approach-health'
            className='absolute left-1/2 top-1/2'
            style={{
              transform: `translate(calc(-50% + ${healthX}px), calc(-50% + ${healthY}px)) rotate(${healthRotate}deg) scale(${cardScale})`,
              opacity: cardOpacity,
              willChange: 'transform, opacity',
            }}
          >
            <div
              className='w-[280px] sm:w-[320px] lg:w-[360px] border border-default bg-subtle/40 p-8 lg:p-10 backdrop-blur-sm'
              style={{
                boxShadow: `0 0 ${40 * smooth}px ${10 * smooth}px rgba(var(--accent), ${0.08 * smooth})`,
              }}
            >
              <h3
                className='text-strong'
                style={{
                  fontSize: 'clamp(24px, 2.6vw, 32px)',
                  fontWeight: 600,
                  lineHeight: 1.15,
                }}
              >
                Health.
              </h3>
              <p
                className='mt-1 serif-accent text-muted'
                style={{
                  fontSize: 'clamp(18px, 1.8vw, 22px)',
                  lineHeight: 1.3,
                }}
              >
                Consumer-directed care
              </p>
            </div>
          </div>

          {/* Care card — far right */}
          <div
            id='index-approach-care'
            className='absolute left-1/2 top-1/2'
            style={{
              transform: `translate(calc(-50% + ${careX}px), calc(-50% + ${careY}px)) rotate(${careRotate}deg) scale(${cardScale})`,
              opacity: cardOpacity,
              willChange: 'transform, opacity',
            }}
          >
            <div
              className='w-[280px] sm:w-[320px] lg:w-[360px] border border-default bg-subtle/40 p-8 lg:p-10 backdrop-blur-sm'
              style={{
                boxShadow: `0 0 ${40 * smooth}px ${10 * smooth}px rgba(var(--accent), ${0.08 * smooth})`,
              }}
            >
              <h3
                className='text-strong'
                style={{
                  fontSize: 'clamp(24px, 2.6vw, 32px)',
                  fontWeight: 600,
                  lineHeight: 1.15,
                }}
              >
                Care.
              </h3>
              <p
                className='mt-1 serif-accent text-muted'
                style={{
                  fontSize: 'clamp(18px, 1.8vw, 22px)',
                  lineHeight: 1.3,
                }}
              >
                Provider tech &amp; services
              </p>
            </div>
          </div>

          {/* Convergence card — appears as Health & Care merge */}
          <div
            id='index-approach-convergence-card'
            className='absolute left-1/2 top-1/2'
            style={{
              transform: `translate(-50%, -50%) scale(${convScale})`,
              opacity: convOpacity,
              pointerEvents: convOpacity < 0.1 ? 'none' : 'auto',
              willChange: 'transform, opacity',
            }}
          >
            <div
              className='w-[320px] sm:w-[380px] lg:w-[420px] border border-accent/40 bg-subtle/60 p-8 lg:p-10 backdrop-blur-sm'
              style={{
                boxShadow: `0 0 60px 20px rgba(var(--accent), ${0.12 * convOpacity})`,
              }}
            >
              <h3
                className='text-strong'
                style={{
                  fontSize: 'clamp(26px, 2.8vw, 36px)',
                  fontWeight: 600,
                  lineHeight: 1.15,
                }}
              >
                Convergence.
              </h3>
              <p
                className='mt-1 serif-accent text-accent'
                style={{
                  fontSize: 'clamp(18px, 1.8vw, 22px)',
                  lineHeight: 1.3,
                }}
              >
                Agency, access, outcomes
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

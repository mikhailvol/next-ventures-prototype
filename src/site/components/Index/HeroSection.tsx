import { useEffect, useRef, useState } from 'react';
import { CursorGlowField } from './CursorGlowField';

export const HeroSection = () => {
  const taglineText = 'Backing the future of whole-person health.';

  const [typedCount, setTypedCount] = useState(0);
  const [typingComplete, setTypingComplete] = useState(false);
  const [taglineExiting, setTaglineExiting] = useState(false);
  const [taglineDone, setTaglineDone] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const taglineRef = useRef<HTMLSpanElement | null>(null);

  // Fallback so the hero never stays hidden if the tagline text is missing
  // or never resolves to a usable string.
  useEffect(() => {
    const t = window.setTimeout(() => {
      setTaglineDone(true);
      setLoaded(true);
    }, 12000);
    return () => window.clearTimeout(t);
  }, []);

  // Drive the whole intro from a single rAF clock based on elapsed time.
  // This avoids chained setTimeout closures that can stall mid-sequence.
  useEffect(() => {
    if (taglineText.length === 0) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) {
      setTypedCount(taglineText.length);
      setTypingComplete(true);
      setTaglineDone(true);
      setLoaded(true);
      return;
    }

    const START_DELAY = 350; // wait before typing begins
    const CHAR_MS = 45; // time per character
    const HOLD_MS = 3000; // hold for 3s after typing completes
    const EXIT_MS = 900; // duration of the refined exit animation

    const total = taglineText.length;
    const typingEnd = START_DELAY + total * CHAR_MS;
    const exitAt = typingEnd + HOLD_MS;
    const revealAt = exitAt + EXIT_MS;

    let raf = 0;
    const startTime = performance.now();
    let markedComplete = false;
    let startedExit = false;
    let revealed = false;

    const tick = (now: number) => {
      const elapsed = now - startTime;

      const charsShown = Math.max(
        0,
        Math.min(total, Math.floor((elapsed - START_DELAY) / CHAR_MS))
      );
      setTypedCount(charsShown);

      if (!markedComplete && elapsed >= typingEnd) {
        markedComplete = true;
        setTypingComplete(true);
      }

      // Begin the refined off animation after the 3s hold.
      if (!startedExit && elapsed >= exitAt) {
        startedExit = true;
        setTaglineExiting(true);
        setLoaded(true); // start revealing the hero beneath as the tagline exits
      }

      if (!revealed && elapsed >= revealAt) {
        revealed = true;
        setTaglineDone(true);
        return; // stop the loop once the hero is fully revealed
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [taglineText]);

  // Per-line upward mask reveal, staggered.
  const lineStyle = (delay: number): React.CSSProperties => ({
    display: 'block',
    transform: loaded ? 'translateY(0)' : 'translateY(105%)',
    opacity: loaded ? 1 : 0,
    transition: `transform 1000ms cubic-bezier(0.22, 0.61, 0.36, 1) ${delay}ms, opacity 1000ms ease ${delay}ms`,
  });

  return (
    <section
      id='index-hero-section'
      className='relative w-full min-h-[88vh] lg:min-h-screen overflow-hidden bg-canvas flex items-center'
    >
      {/* Cursor-driven warm light field, lives behind everything */}
      <CursorGlowField />

      {/* Film grain / noise overlay to warm up the flat digital look */}
      <div
        id='index-hero-grain'
        aria-hidden='true'
        className='pointer-events-none absolute inset-0 z-[1] mix-blend-overlay'
        style={{
          opacity: 0.06,
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundSize: '160px 160px',
        }}
      />

      {/* Thin fixed vertical hairline near the left edge */}
      <div
        id='index-hero-hairline'
        aria-hidden='true'
        className='pointer-events-none absolute top-0 bottom-0 left-6 md:left-12 lg:left-16 z-[2] w-px bg-strong/10'
      />

      {/* Centered tagline that types in, holds, then animates off refinedly */}
      <div
        id='index-hero-tagline-wrap'
        className='pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-6'
        style={{
          opacity: taglineDone ? 0 : 1,
          visibility: taglineDone ? 'hidden' : 'visible',
        }}
        aria-hidden={taglineDone}
      >
        <span
          ref={taglineRef}
          id='index-hero-tagline'
          className='text-center font-mono text-[13px] md:text-[15px] tracking-[0.18em] uppercase text-accent/90'
          style={{
            transform: taglineExiting
              ? 'translateY(105%)'
              : 'translateY(0)',
            opacity: taglineExiting ? 0 : 1,
            transition:
              'opacity 900ms ease, transform 1000ms cubic-bezier(0.22, 0.61, 0.36, 1)',
          }}
        >
          {taglineText.slice(0, typedCount)}
          <span
            id='index-hero-tagline-caret'
            aria-hidden='true'
            className='inline-block w-px h-[1em] ml-1 align-middle bg-accent/90 animate-pulse'
            style={{ opacity: typingComplete || taglineExiting ? 0 : 1 }}
          />
        </span>
      </div>

      <div
        id='index-hero-inner'
        className='relative z-10 w-full max-w-[1100px] mx-auto px-6 md:px-12 lg:px-16 transition-opacity duration-300'
        style={{ opacity: loaded ? 1 : 0 }}
      >
        <h1
          id='index-hero-headline-anchor-noop'
          aria-hidden='true'
          style={{ display: 'none' }}
        />
        <h1
          id='index-hero-headline'
          className='text-strong leading-[0.95] tracking-[-0.03em] text-[38px] sm:text-[56px] lg:text-[82px] max-w-[16ch]'
          style={{ fontWeight: 500 }}
        >
          <span
            id='index-hero-line-mask-a'
            className='block overflow-hidden pb-[0.12em] -mb-[0.22em]'
          >
            <span style={lineStyle(0)}>
              <span>Investing at the</span>
            </span>
          </span>
          <span
            id='index-hero-line-mask-b'
            className='block overflow-hidden pb-[0.12em] -mb-[0.12em]'
          >
            <span style={lineStyle(140)}>
              <span
                className='serif-accent inline-block leading-[1.02]'
                style={{ color: 'rgb(255, 226, 196)' }}
              >
                convergence
              </span>
            </span>
          </span>
          <span id='index-hero-line-mask-c' className='block overflow-hidden'>
            <span style={lineStyle(280)}>
              <span>of health and care.</span>
            </span>
          </span>
        </h1>
      </div>
    </section>
  );
};

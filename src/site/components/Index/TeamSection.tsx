import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const TeamSection = () => {
  const innerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = innerRef.current;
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
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id='index-team-section'
      className='relative w-full bg-canvas border-t border-default'
      style={{ paddingTop: '112px', paddingBottom: '112px' }}
    >
      <div
        id='index-team-inner'
        ref={innerRef}
        className='w-full max-w-[1100px] mx-auto px-6 md:px-12 lg:px-16 flex flex-col gap-10'
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(24px)',
          transition:
            'opacity 900ms cubic-bezier(0.22, 0.61, 0.36, 1), transform 900ms cubic-bezier(0.22, 0.61, 0.36, 1)',
        }}
      >
        <span className='palette-small-text uppercase tracking-[0.18em] text-muted'>
          The team
        </span>
        <h2
          className='max-w-[20ch] text-default leading-[1.18] tracking-[-0.01em] text-[26px] sm:text-[34px] lg:text-[42px]'
          style={{ fontWeight: 400 }}
        >
          A small, senior partnership that has built and operated before backing.
        </h2>
        <div id='index-team-cta-wrap'>
          <Link
            to='/team'
            className='pill-link palette-small-text uppercase tracking-[0.06em]'
          >
            <span>Meet the team</span>
            <ArrowUpRight aria-hidden='true' className='w-4 h-4' strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </section>
  );
};

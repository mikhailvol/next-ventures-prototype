import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { WordReveal } from './WordReveal';

interface FeaturedCompany {
  key: string;
  logo: string;
  logoAlt: string;
  desc: string;
  logoHeight: number;
}

const FEATURED: FeaturedCompany[] = [
  {
    key: 'oura',
    logo: '/assets/1e47b16d0b.png',
    logoAlt: 'Oura logo',
    desc: 'Smart ring for fitness, stress, sleep, and health.',
    logoHeight: 52,
  },
  {
    key: 'pairteam',
    logo: '/assets/logo-pairteam-new.png',
    logoAlt: 'Pair Team logo',
    desc: 'AI-powered care delivery system for the safety net.',
    logoHeight: 24,
  },
  {
    key: 'branchlab',
    logo: '/assets/bc6f4d1ca9.png',
    logoAlt: 'BranchLab logo',
    desc: 'AI-native platform for pharma commercialization.',
    logoHeight: 93,
  },
  {
    key: 'tokaido',
    logo: '/assets/logo-tokaido.png',
    logoAlt: 'Tokaido Health logo',
    desc: 'Intelligent pharmacy benefit navigation.',
    logoHeight: 80,
  },
  {
    key: 'ephemeral',
    logo: '/assets/logo-ephemeral.png',
    logoAlt: 'Ephemeral Technologies logo',
    desc: 'Accelerating the creation and delivery of new medicines.',
    logoHeight: 52,
  },
];

const VISIBLE = 3;

export const ThesisPortfolioSection = () => {
  const innerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [offset, setOffset] = useState(0);

  const total = FEATURED.length;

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

  const visibleCompanies = Array.from({ length: VISIBLE }, (_, i) =>
    FEATURED[(offset + i) % total]
  );

  return (
    <section
      id='index-thesis-section'
      className='relative w-full bg-canvas border-t border-default'
      style={{ paddingTop: '112px', paddingBottom: '112px' }}
    >
      <div
        id='index-thesis-inner'
        ref={innerRef}
        className='w-full max-w-[1100px] mx-auto px-6 md:px-12 lg:px-16'
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(24px)',
          transition:
            'opacity 900ms cubic-bezier(0.22, 0.61, 0.36, 1), transform 900ms cubic-bezier(0.22, 0.61, 0.36, 1)',
        }}
      >
        <WordReveal
          text='Next Ventures is an early-stage venture capital firm accelerating the shift to an intelligent, interconnected future of health.'
          as='h2'
          className='max-w-[24ch] leading-[1.18] tracking-[-0.01em] text-[26px] sm:text-[34px] lg:text-[42px]'
          style={{ fontWeight: 400 }}
        />

        <div
          id='index-thesis-portfolio-label-row'
          className='mt-24 lg:mt-32 flex items-center gap-4'
        >
          <span className='palette-small-text uppercase tracking-[0.18em] text-muted'>
            Selected portfolio
          </span>
          <span
            aria-hidden='true'
            className='h-px flex-1 bg-default'
          />
          {/* Carousel arrows */}
          <div className='flex items-center gap-2'>
            <button
              onClick={() => setOffset((o) => (o - 1 + total) % total)}
              className='w-9 h-9 flex items-center justify-center rounded-full border border-default transition-colors duration-200 hover:border-accent hover:text-accent'
              style={{ cursor: 'pointer' }}
              aria-label='Previous companies'
            >
              <ChevronLeft className='w-4 h-4' strokeWidth={1.5} />
            </button>
            <button
              onClick={() => setOffset((o) => (o + 1) % total)}
              className='w-9 h-9 flex items-center justify-center rounded-full border border-default transition-colors duration-200 hover:border-accent hover:text-accent'
              style={{ cursor: 'pointer' }}
              aria-label='Next companies'
            >
              <ChevronRight className='w-4 h-4' strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <div
          id='index-thesis-featured-grid'
          className='mt-12 grid grid-cols-1 md:grid-cols-3 gap-6'
        >
          {visibleCompanies.map((company, i) => (
            <article
              key={company.key}
              id={`index-thesis-featured-${offset + i}`}
              className='group flex flex-col justify-between gap-12 border border-default bg-subtle/40 p-8 lg:p-10 transition-colors duration-300 hover:border-strong'
              style={{ minHeight: '280px' }}
            >
              <div
                className='flex items-center h-10 md:h-12'
              >
                <img
                  src={company.logo}
                  alt={company.logoAlt}
                  className='w-auto object-contain opacity-80 group-hover:opacity-100 transition-opacity duration-300'
                  style={{ filter: 'brightness(0) invert(1)', height: `${company.logoHeight}px` }}
                  loading='lazy'
                />
              </div>

              <div className='flex flex-col gap-4'>
                <p
                  className='max-w-[42ch] text-muted'
                  style={{ fontSize: 'clamp(15px, 1.4vw, 17px)', lineHeight: 1.5 }}
                >
                  {company.desc}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div id='index-thesis-cta-wrap' className='mt-16'>
          <Link
            to='/portfolio'
            className='pill-link palette-small-text uppercase tracking-[0.06em]'
          >
            <span>View all companies</span>
            <ArrowUpRight aria-hidden='true' className='w-4 h-4' strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </section>
  );
};

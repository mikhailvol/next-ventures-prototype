import { useEffect, useRef, useState } from 'react';

interface TeamMember {
  name: string;
  title: string;
  location: string;
  photo: string;
  linkedin: string;
  /** object-position to center each person in the square */
  objectPosition: string;
}

const TEAM: TeamMember[] = [
  { name: 'Lance Armstrong', title: 'General Partner', location: 'TX', photo: '/assets/headshot-la.png', linkedin: '#', objectPosition: '65% 15%' },
  { name: 'Mel Strong', title: 'General Partner', location: 'PDX', photo: '/assets/headshot-ms.png', linkedin: '#', objectPosition: '55% 15%' },
  { name: 'Jordan Pascasio', title: 'Partner', location: 'NYC', photo: '/assets/headshot-jordan.png', linkedin: '#', objectPosition: '50% 15%' },
  { name: 'Felix Kim', title: 'Principal', location: 'SF', photo: '/assets/headshot-fk.png', linkedin: '#', objectPosition: '50% 10%' },
];

const LinkedInIcon = () => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    viewBox='0 0 24 24'
    fill='currentColor'
    className='w-[14px] h-[14px]'
  >
    <path d='M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' />
  </svg>
);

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

        <div
          id='index-team-grid'
          className='grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12'
        >
          {TEAM.map((member) => (
            <div key={member.name} className='flex flex-col'>
              <div className='w-full aspect-square overflow-hidden rounded-lg'>
                <img
                  src={member.photo}
                  alt={member.name}
                  className='w-full h-full object-cover'
                  loading='lazy'
                  style={{
                    filter: 'grayscale(100%)',
                    objectPosition: member.objectPosition,
                  }}
                />
              </div>

              <div className='mt-4 flex items-start justify-between'>
                <div className='flex flex-col gap-0.5'>
                  <span
                    className='text-strong'
                    style={{
                      fontSize: 'clamp(16px, 1.4vw, 20px)',
                      fontWeight: 600,
                      lineHeight: 1.2,
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {member.name}
                  </span>
                  <span
                    className='text-muted'
                    style={{
                      fontSize: 'clamp(11px, 1vw, 13px)',
                      fontWeight: 400,
                      letterSpacing: '0.04em',
                      textTransform: 'uppercase',
                      lineHeight: 1.4,
                    }}
                  >
                    {member.title} | {member.location}
                  </span>
                </div>

                <a
                  href={member.linkedin}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='mt-0.5 text-white/40 hover:text-white transition-colors duration-200'
                  aria-label={`${member.name} on LinkedIn`}
                >
                  <LinkedInIcon />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

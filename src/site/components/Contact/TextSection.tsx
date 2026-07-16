const StatementBlock = ({
  paragraphs,
  className = '',
}: {
  paragraphs: string[];
  className?: string;
}) => {
  return (
    <div className={`w-full ${className}`}>
      {paragraphs.map((text, idx) => (
        <p
          key={`p-${idx}`}
          className='text-default/85 leading-relaxed'
          style={{
            fontSize: 'clamp(20px, 2.2vw, 28px)',
            fontWeight: 360,
            lineHeight: 1.35,
            letterSpacing: '0',
            marginBottom: idx < paragraphs.length - 1 ? '1.25em' : 0,
          }}
        >
          {text}
        </p>
      ))}
    </div>
  );
};

const TeamPhoto = () => {
  return (
    <div className='relative w-full overflow-hidden border border-default bg-subtle'>
      <img
        src='/assets/2273b7173d.png'
        alt='Two people reviewing notes together at a sunlit table during a working session'
        className='block w-full h-auto object-cover aspect-[16/9]'
        loading='lazy'
        decoding='async'
        style={{
          filter: 'grayscale(0.4) sepia(0.15) hue-rotate(180deg) saturate(0.7) brightness(0.8) contrast(1.05)',
          mixBlendMode: 'luminosity',
          opacity: 0.9,
        }}
      />
      <div
        aria-hidden='true'
        className='absolute inset-0 pointer-events-none bg-canvas/30'
      />
      <div className='absolute bottom-0 left-0 right-0 p-6 md:p-8'>
        <p
          className='text-on-primary'
          style={{
            fontSize: '12px',
            fontWeight: 400,
            letterSpacing: '0.24px',
            lineHeight: 1.5,
          }}
        >
          Partner working session, late 2025
        </p>
      </div>
    </div>
  );
};

const HowWeWorkBlock = () => {
  return (
    <div className='mt-24 md:mt-32 lg:mt-40'>
      <div className='grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 md:gap-16 items-start'>
        <div className='flex flex-col gap-6'>
          <span className='palette-small-text text-muted uppercase tracking-[0.18em]'>
            Working style
          </span>
          <h2
            className='text-strong'
            style={{
              fontSize: 'clamp(34px, 4.5vw, 49px)',
              fontWeight: 360,
              lineHeight: 1.15,
              letterSpacing: '0',
            }}
          >
            Operator-grade attention, on a decade-long clock.
          </h2>
          <div
            aria-hidden='true'
            className='h-px w-16 bg-accent mt-2'
          />
        </div>
        <div className='flex flex-col gap-6'>
          <p
            className='text-default/75 leading-relaxed'
            style={{
              fontSize: '17px',
              fontWeight: 400,
              lineHeight: 1.55,
              letterSpacing: '0.01em',
            }}
          >
            First call is a partner, not an associate. We move to a decision in two to three weeks for most companies, longer when diligence requires it. We tell you no quickly when it is no, and we tell you why.
          </p>
          <p
            className='text-default/75 leading-relaxed'
            style={{
              fontSize: '17px',
              fontWeight: 400,
              lineHeight: 1.55,
              letterSpacing: '0.01em',
            }}
          >
            After the check, we are useful where it matters: hiring the first ten, navigating regulated go-to-market, payer and provider introductions, and the unglamorous work of pricing and packaging. We do not run your company, and we do not pretend the operator playbook ends at series A.
          </p>
          <p
            className='text-default/75 leading-relaxed'
            style={{
              fontSize: '17px',
              fontWeight: 400,
              lineHeight: 1.55,
              letterSpacing: '0.01em',
            }}
          >
            We underwrite in decades. Tissue, behavior, and infrastructure compound on a longer clock than software, and the founders we back deserve a partner who is still in the room when the second wave of work begins.
          </p>
        </div>
      </div>
    </div>
  );
};

export const TextSection = () => {
  return (
    <section
      id='contact-text-section'
      className='relative bg-canvas'
      style={{ paddingTop: '128px', paddingBottom: '128px' }}
      aria-label='How Next Ventures partners with founders'
    >
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-0 opacity-15'
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgb(var(--fg-default)) 1px, transparent 0)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className='relative mx-auto w-full max-w-[1200px] px-6 md:px-12 lg:px-[8.3%]'>
        <div className='max-w-[44ch] mb-16 md:mb-20'>
          <span className='palette-small-text text-muted uppercase tracking-[0.18em] block mb-6'>
            How we partner
          </span>
          <StatementBlock
            paragraphs={['We are a small firm with a long horizon. We back founders at pre-seed and seed who are rebuilding the connective tissue of whole-person health, prevention, performance, care delivery, mental health, diagnostics, nutrition, fitness, and the infrastructure that ties them together.']}
          />
        </div>

        <TeamPhoto />

        <HowWeWorkBlock />
      </div>
    </section>
  );
};

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface PortfolioCompany {
  logoSrc: string;
  logoAlt: string;
  href?: string;
  name: string;
  description: string;
  ceo: string;
}

const COMPANIES: PortfolioCompany[] = [
  { logoSrc: '/assets/4e2c296f0f.png', logoAlt: 'Healthier Intelligence logo', href: 'https://www.healthier.inc/', name: 'Healthier Intelligence', description: 'Clinical intelligence platform for Oncology', ceo: '-' },
  { logoSrc: '/assets/bc6f4d1ca9.png', logoAlt: 'BranchLab logo', href: 'https://branchlab.com/', name: 'BranchLab', description: 'AI-native platform for pharma commercialization', ceo: 'Josh Walsh' },
  { logoSrc: '/assets/1e47b16d0b.png', logoAlt: 'Oura logo', href: 'https://ouraring.com/', name: 'Oura Ring', description: 'Smart ring for fitness, stress, sleep & health', ceo: 'Tom Hale' },
  { logoSrc: '/assets/7daa38c8bc.png', logoAlt: 'Pair Team logo', href: 'https://pairteam.com/', name: 'Pair Team', description: 'AI-powered care delivery system for the safety net', ceo: 'Neil Batlivala' },
  { logoSrc: '/assets/53e340f312.png', logoAlt: 'Tokaido Health logo', href: 'https://www.tokaidohealth.com/', name: 'Tokaido Health', description: 'Intelligent pharmacy benefit navigation', ceo: 'Ben Ryugo' },
  { logoSrc: '/assets/b86f0e6af4.png', logoAlt: 'Cofertility logo', href: 'https://www.cofertility.com/', name: 'Cofertility', description: 'Human-centered egg donation platform connecting donors and intended parents', ceo: 'Lauren Makler' },
  { logoSrc: '/assets/84e473ef6c.png', logoAlt: 'Vital logo', href: 'https://vitalbio.com/', name: 'Vital Biosciences', description: 'Reimagining lab testing to enable radically accessible care', ceo: 'Vasu Nadella' },
  { logoSrc: '/assets/254b83b220.png', logoAlt: 'Outside logo', href: 'https://www.outsideinc.com/', name: 'Outside', description: 'The premier destination for active lifestyle enthusiasts', ceo: 'Robin Thurston' },
  { logoSrc: '/assets/42728df84f.png', logoAlt: 'Trial Library logo', href: 'https://www.triallibrary.com/', name: 'Trial Library', description: 'AI-platform that accelerates access to precision medicine', ceo: 'Dr. Hala Borno' },
  { logoSrc: '/assets/89445fdbee.png', logoAlt: 'Ephemeral Technologies Logo', href: 'https://www.ephemeral.now/', name: 'Ephemeral Technologies', description: 'Accelerating the creation and delivery of new medicines', ceo: '-' },
  { logoSrc: '/assets/8ba535d9da.png', logoAlt: 'evergreen logo', href: 'https://eatevergreen.com/', name: 'Evergreen', description: 'Clean-label frozen breakfast platform for modern families', ceo: 'Emily Groden' },
  { logoSrc: '/assets/ee1e7b78e7.png', logoAlt: 'Wthn Logo', href: 'https://wthn.com/', name: 'WTHN', description: 'Acupuncture for modern life', ceo: 'Michelle Larivee' },
  { logoSrc: '/assets/d0d3f69d33.png', logoAlt: 'Ramble logo', href: 'https://ramble.camp/', name: 'Ramble', description: 'Redefining the campground asset class', ceo: 'Matt Oesterle' },
  { logoSrc: '/assets/379cf7b978.png', logoAlt: 'Terra logo', href: 'https://tryterra.co/', name: 'Terra', description: 'The health API enabling developers to dynamic data through a single source', ceo: 'Kyriakos Eleftheriou' },
  { logoSrc: '/assets/094d659806.png', logoAlt: 'Eternal Logo', href: 'https://eternal.co/', name: 'Eternal', description: 'Health care for athletes, from athletes', ceo: 'Alex Mather' },
  { logoSrc: '/assets/e6ecad465f.webp', logoAlt: 'SteadyMD logo', href: 'https://www.steadymd.com/', name: 'SteadyMD', description: 'Powering high-quality telehealth experiences at scale', ceo: 'Guy Friedman' },
  { logoSrc: '/assets/3450b1c231.svg', logoAlt: 'Moodhealth Logo', href: 'https://moodhealth.com/', name: 'Mood Health', description: 'Making high-quality mental health care affordable, convenient, and accessible to all', ceo: 'Mike Clare' },
  { logoSrc: '/assets/39e572923c.png', logoAlt: 'Momentous logo', href: 'https://www.livemomentous.com/', name: 'Momentous', description: 'Human performance supplements to enhance and improve your body and mind', ceo: 'Jeff Byers' },
  { logoSrc: '/assets/0fcd4eee6f.png', logoAlt: 'Prose foods logo', href: 'https://www.prosefoods.com/', name: 'Prose Foods', description: 'Reimagining how we source, produce and experience food', ceo: 'Dylan Nugent' },
  { logoSrc: '/assets/fd73274540.svg', logoAlt: 'Juno Logo', href: 'https://www.juno.care/', name: 'Juno Medical', description: 'Modern and comprehensive healthcare for the whole family', ceo: 'Dr. Akili Hinson' },
  { logoSrc: '/assets/75e0ecb93b.png', logoAlt: 'Adaptyx Logo', href: undefined, name: 'Adaptyx Biosciences', description: 'Expanding continuous sensing capabilities to a full range of biomarkers', ceo: 'Stealth' },
  { logoSrc: '/assets/46e1a8ad48.png', logoAlt: 'Humane Logo', href: 'https://hu.ma.ne/', name: 'Humane', description: 'The world\'s first AI wearable that lets you bring AI with you everywhere and interact with the world around you', ceo: 'Bethany Bongiorno' },
  { logoSrc: '/assets/1d5a4b7eac.png', logoAlt: 'OkCapsule Logo', href: 'https://www.okcapsule.com/', name: 'OK Capsule', description: 'Manufacturing platform that enables providers and retailers to offer personalized supplements at scale', ceo: 'Dr. Andrew Brandeis' },
  { logoSrc: '/assets/b5d20df4b1.png', logoAlt: 'Genopets logo', href: 'https://www.genopets.me/', name: 'Genopets', description: 'Move to Earn game that makes it fun and profitable to live an active lifestyle', ceo: 'Albert Chen' },
  { logoSrc: '/assets/120e9b858b.png', logoAlt: 'Scorched Ice Logo', href: 'https://scorchedice.ca/', name: 'Scorched Ice', description: 'Wearable sensor that helps hockey players improve and track skating performance', ceo: 'John Lowe' },
  { logoSrc: '/assets/98eba2d282.png', logoAlt: 'Orphyx', href: 'https://www.orpyx.com/', name: 'Orpyx', description: 'A sensory insole system focused on remote patient monitoring', ceo: 'Dr. Breanne Everett' },
  { logoSrc: '/assets/e96efcd3ee.png', logoAlt: 'Powerdot logo', href: 'https://www.powerdot.com/', name: 'Powerdot', description: 'The world\'s first smart muscle stimulator', ceo: 'Eric Glader' },
  { logoSrc: '/assets/44f9e64ce8.png', logoAlt: 'Hammerhead wordmark logo', href: 'https://www.hammerhead.io/', name: 'Hammerhead', description: 'Smart cycling computer and navigation for the modern rider', ceo: '-' },
];

// Render order of card indices to match the live portfolio sequence.
const CARD_ORDER = [
  9, 0, 4, 3, 2, 1, 5, 8, 7, 6, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
  22, 23, 24, 25, 26, 27,
];

// Card indices for companies that have exited.
const EXITED_INDICES = new Set([26, 27]);

const FlipCard = ({
  index,
  company,
}: {
  index: number;
  company: PortfolioCompany;
}) => {
  const [flipped, setFlipped] = useState(false);
  const href = company.href;

  return (
    <div
      className='group relative h-40 md:h-48 cursor-pointer'
      style={{ perspective: '1200px' }}
      onClick={() => setFlipped(f => !f)}
      role='button'
      tabIndex={0}
      aria-pressed={flipped}
      onKeyDown={e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setFlipped(f => !f);
        }
      }}
    >
      <div
        className='relative h-full w-full transition-transform duration-700 ease-out'
        style={{
          transformStyle: 'preserve-3d',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        {/* Front face: logo */}
        <div
          className='absolute inset-0 flex items-center justify-center px-8 transition-colors duration-300 group-hover:bg-subtle'
          style={{ backfaceVisibility: 'hidden' }}
        >
          {EXITED_INDICES.has(index) && (
            <span
              className='absolute top-2 left-2 z-10 bg-accent text-on-accent palette-small-text uppercase tracking-[0.12em] px-2 py-1'
            >
              Exited
            </span>
          )}
          <img
            src={company.logoSrc}
            alt={company.logoAlt}
            className={`w-auto max-w-[80%] object-contain opacity-60 group-hover:opacity-100 transition-opacity duration-300 ${
              index === 0
                ? 'max-h-24 md:max-h-28'
                : 'max-h-16 md:max-h-20'
            }`}
            style={{
              filter:
                index === 17
                  ? 'invert(1)'
                  : 'brightness(0) invert(1)',
            }}
            loading='lazy'
          />
        </div>

        {/* Back face: copy */}
        {href ? (
          <a
            href={href}
            target='_blank'
            rel='noopener noreferrer'
            onClick={e => e.stopPropagation()}
            className='absolute inset-0 flex flex-col bg-subtle p-6 md:p-7 transition-colors duration-300 hover:bg-panel'
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
          >
            <span className='palette-small-text uppercase tracking-[0.12em] text-muted'>
              {company.name}
            </span>
            <p
              className='mt-2 text-strong'
              style={{ fontSize: 'clamp(15px, 1.4vw, 18px)', lineHeight: 1.3, fontWeight: 500 }}
            >
              {company.description}
            </p>
            <div className='mt-auto flex items-end justify-between gap-3'>
              <div className='flex flex-col gap-1'>
                <span className='palette-small-text uppercase tracking-[0.12em] text-muted'>
                  CEO
                </span>
                <span
                  className='text-strong'
                  style={{ fontSize: '15px', fontWeight: 500 }}
                >
                  {company.ceo}
                </span>
              </div>
              <ArrowUpRight
                className='w-5 h-5 text-default flex-shrink-0'
                strokeWidth={1.5}
                aria-hidden='true'
              />
            </div>
          </a>
        ) : (
          <div
            className='absolute inset-0 flex flex-col bg-subtle p-6 md:p-7'
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
          >
            <span className='palette-small-text uppercase tracking-[0.12em] text-muted'>
              {company.name}
            </span>
            <p
              className='mt-2 text-strong'
              style={{ fontSize: 'clamp(15px, 1.4vw, 18px)', lineHeight: 1.3, fontWeight: 500 }}
            >
              {company.description}
            </p>
            <div className='mt-auto flex items-end justify-between gap-3'>
              <div className='flex flex-col gap-1'>
                <span className='palette-small-text uppercase tracking-[0.12em] text-muted'>
                  CEO
                </span>
                <span
                  className='text-strong'
                  style={{ fontSize: '15px', fontWeight: 500 }}
                >
                  {company.ceo}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export const PortfolioSection = () => {
  return (
    <section
      className='relative w-full bg-canvas'
      style={{ paddingTop: '160px', paddingBottom: '128px' }}
    >
      <div className='w-full max-w-[1100px] mx-auto px-6 md:px-12 lg:px-16'>
        <span className='palette-small-text uppercase tracking-[0.18em] text-muted'>
          Our portfolio
        </span>
        <h1
          className='mt-6 max-w-[18ch] text-strong leading-[1.08] tracking-[-0.02em] text-[36px] sm:text-[52px] lg:text-[64px]'
          style={{ fontWeight: 500 }}
        >
          Founders we are backing today.
        </h1>
        <p
          className='mt-8 max-w-[56ch] text-muted'
          style={{ fontSize: 'clamp(16px, 1.6vw, 19px)', lineHeight: 1.5 }}
        >
          A constellation of early-stage companies working across prevention, performance, care delivery, diagnostics, and the infrastructure tying them together.
        </p>

        <div className='mt-20 lg:mt-28 grid grid-cols-2 sm:grid-cols-3 items-center'>
          {CARD_ORDER.map(i => (
            <FlipCard key={i} index={i} company={COMPANIES[i]} />
          ))}
        </div>
      </div>
    </section>
  );
};

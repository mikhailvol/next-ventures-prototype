import { ReactNode } from 'react';
import { Link } from 'react-router-dom';

function LinkedInIcon() {
  return (
    <svg
      width='18'
      height='18'
      viewBox='0 0 24 24'
      fill='currentColor'
      aria-hidden='true'
    >
      <path d='M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.063 2.063 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' />
    </svg>
  );
}

function XIcon() {
  return (
    <svg
      width='16'
      height='16'
      viewBox='0 0 24 24'
      fill='currentColor'
      aria-hidden='true'
    >
      <path d='M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z' />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      width='18'
      height='18'
      viewBox='0 0 24 24'
      fill='currentColor'
      aria-hidden='true'
    >
      <path d='M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z' />
    </svg>
  );
}

function SubstackIcon() {
  return (
    <svg
      width='16'
      height='16'
      viewBox='0 0 24 24'
      fill='currentColor'
      aria-hidden='true'
    >
      <path d='M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z' />
    </svg>
  );
}

type SocialLink = {
  href: string;
  label: string;
  icon: ReactNode;
};

const SOCIAL_LINKS: SocialLink[] = [
  {
    href: 'https://www.linkedin.com/company/nextventuresvc/',
    label: 'LinkedIn',
    icon: <LinkedInIcon />,
  },
  { href: 'https://x.com/nextventuresvc', label: 'X', icon: <XIcon /> },
  {
    href: 'https://www.instagram.com/nextventures/',
    label: 'Instagram',
    icon: <InstagramIcon />,
  },
  {
    href: 'https://substack.com/@nextventures',
    label: 'Substack',
    icon: <SubstackIcon />,
  },
];

export const Footer = () => {
  return (
    <footer
      id='site-footer'
      className='bg-canvas w-full border-t border-default'
    >
      <div className='mx-auto w-full max-w-[1100px] px-6 md:px-12 lg:px-16 py-16 md:py-20'>
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16'>
          {/* Wordmark + tagline */}
          <div className='lg:col-span-5 flex flex-col gap-6'>
            <span
              className='palette-small-text uppercase tracking-[0.18em] text-strong'
              style={{ fontWeight: 600 }}
            >
              NEXT VENTURES
            </span>
            <p
              className='max-w-[34ch] text-muted'
              style={{
                fontSize: '16px',
                lineHeight: 1.5,
              }}
            >
              Early-stage capital for founders building the connective tissue of
              whole-person health.
            </p>
            <div className='flex flex-col'>
              <span className='palette-small-text text-muted'>
                2901 Bee Caves Rd., Building O
              </span>
              <span className='palette-small-text text-muted'>
                Austin, TX 78746
              </span>
            </div>
          </div>

          {/* Persistent nav repeated */}
          <nav
            aria-label='Footer'
            className='lg:col-span-3 flex flex-col gap-3'
          >
            <Link
              to='/portfolio'
              className='palette-small-text uppercase tracking-[0.06em] text-default hover:text-accent transition-colors duration-200'
            >
              Portfolio
            </Link>
            <Link
              to='/team'
              className='palette-small-text uppercase tracking-[0.06em] text-default hover:text-accent transition-colors duration-200'
            >
              Team
            </Link>
            <Link
              to='/#index-approach-section'
              className='palette-small-text uppercase tracking-[0.06em] text-default hover:text-accent transition-colors duration-200'
            >
              About
            </Link>
          </nav>

          {/* Email */}
          <address className='lg:col-span-4 not-italic flex flex-col gap-4'>
            <a
              href='mailto:hello@nextventures.com'
              className='self-start text-muted hover:text-accent transition-colors duration-200'
              style={{ fontSize: '16px', lineHeight: 1.5 }}
            >
              hello@nextventures.com
            </a>
          </address>
        </div>

        <div className='mt-16 md:mt-20 pt-8 flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-8 border-t border-default'>
          <div className='flex flex-col gap-2'>
            <span className='palette-small-text text-muted'>
              © 2026 Next Ventures. All rights reserved.
            </span>
          </div>
          <div className='flex items-center gap-4'>
            {SOCIAL_LINKS.map(link => (
              <a
                key={link.href}
                href={link.href}
                aria-label={link.label}
                className='flex h-10 w-10 items-center justify-center rounded-full border border-default text-default hover:text-accent hover:border-accent transition-colors duration-200'
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

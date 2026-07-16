import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

type NavLink = {
  text: string;
  href: string;
};

const NAV_LINKS: NavLink[] = [
  { text: 'Portfolio', href: '/portfolio' },
  { text: 'Team', href: '/team' },
  { text: 'About', href: '/#index-approach-section' },
];

// Light wordmark on the dark canvas
const LOGO_SRC = '/assets/60e31f3991.png';

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const logoAlt = 'Next Ventures';
  const openMenuLabel = 'Open menu';
  const closeMenuLabel = 'Close menu';

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header className='fixed top-0 left-0 z-50 w-full bg-canvas/80 backdrop-blur-sm border-b border-default'>
        <div className='flex items-center justify-between px-6 md:px-12 lg:px-16 py-5'>
          <Link to='/' className='inline-block'>
            <img
              src={LOGO_SRC}
              alt={logoAlt}
              className='w-auto h-6 md:h-7 object-contain'
            />
          </Link>
          <button
            onClick={() => setMobileMenuOpen(o => !o)}
            className='p-2 text-default hover:text-accent transition-colors'
            aria-label={mobileMenuOpen ? closeMenuLabel : openMenuLabel}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className='fixed inset-0 top-[65px] z-40 bg-canvas px-6 md:px-12 lg:px-16 pt-12 flex flex-col'>
          <ul className='flex flex-col gap-1'>
            {NAV_LINKS.map(link => (
              <li key={link.href}>
                <Link
                  to={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className='block py-4 palette-h3 uppercase tracking-[0.02em] text-default hover:text-accent transition-colors border-b border-subtle'
                >
                  {link.text}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
};

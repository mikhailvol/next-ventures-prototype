import { ReactNode } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

interface SiteLayoutProps {
  id: string;
  children: ReactNode;
}

// Top hamburger nav. The header is fixed at the top; content is pushed down by
// its height and spans the full width.
export const SiteLayout = ({ id, children }: SiteLayoutProps) => {
  return (
    <div id={id} className='min-h-screen bg-canvas'>
      <Header />
      <div
        id={`${id}-content-shift`}
        className='pt-[65px]'
      >
        <main id={`${id}-main`}>{children}</main>
        <Footer />
      </div>
    </div>
  );
};

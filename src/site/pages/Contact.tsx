import { SiteLayout } from '@/components/SiteLayout';
import { HeroSection } from '@/components/Contact/HeroSection';
import { TextSection } from '@/components/Contact/TextSection';
import { FAQSection } from '@/components/Contact/FAQSection';
import { CTASection } from '@/components/Contact/CTASection';

export const Contact = () => {
  return (
    <SiteLayout id='contact-page'>
      <HeroSection />
      <TextSection />
      <FAQSection />
      <CTASection />
    </SiteLayout>
  );
};

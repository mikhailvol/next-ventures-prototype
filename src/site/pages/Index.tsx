import { SiteLayout } from '@/components/SiteLayout';
import { HeroSection } from '@/components/Index/HeroSection';
import { ThesisPortfolioSection } from '@/components/Index/ThesisPortfolioSection';
import { ApproachSection } from '@/components/Index/ApproachSection';
import { TeamSection } from '@/components/Index/TeamSection';

export const Index = () => {
  return (
    <SiteLayout id='index-page'>
      <HeroSection />
      <ThesisPortfolioSection />
      <ApproachSection />
      <TeamSection />
    </SiteLayout>
  );
};

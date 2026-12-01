import { AboutSnapshotSection } from '@/components/home/AboutSnapshotSection';
import { ConsultationCtaSection } from '@/components/home/ConsultationCtaSection';
import { CultivationSystemsSection } from '@/components/home/CultivationSystemsSection';
import { FeaturedVarietiesSection } from '@/components/home/FeaturedVarietiesSection';
import { HeroSection } from '@/components/home/HeroSection';
import { ResearchBannerSection } from '@/components/home/ResearchBannerSection';
import { SeedPortfolioSection } from '@/components/home/SeedPortfolioSection';
import { ValuePillarsStrip } from '@/components/home/ValuePillarsStrip';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ValuePillarsStrip />
      <SeedPortfolioSection />
      <ResearchBannerSection />
      <FeaturedVarietiesSection />
      <AboutSnapshotSection />
      <CultivationSystemsSection />
      <ConsultationCtaSection />
    </>
  );
}

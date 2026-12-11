import { AboutSection } from '@/components/home/about-section';
import { CtaSection } from '@/components/home/cta-section';
import { FeaturedProjectsSection } from '@/components/home/featured-projects-section';
import { HeroSection } from '@/components/home/hero-section';
import { RolesSection } from '@/components/home/roles-section';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <RolesSection />
      <FeaturedProjectsSection />
      <CtaSection />
    </>
  );
}

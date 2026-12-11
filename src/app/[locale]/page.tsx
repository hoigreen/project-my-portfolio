import { setRequestLocale } from 'next-intl/server';
import { use } from 'react';
import { AboutSection } from '@/components/home/about-section';
import { CtaSection } from '@/components/home/cta-section';
import { FeaturedProjectsSection } from '@/components/home/featured-projects-section';
import { HeroSection } from '@/components/home/hero-section';
import { RolesSection } from '@/components/home/roles-section';
import type { Locale } from '@/i18n/routing';

export default function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale as Locale);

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

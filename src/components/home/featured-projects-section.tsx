import { useLocale, useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { getFeaturedProjects } from '@/content/projects';
import { Link } from '@/i18n/navigation';
import { FeaturedProjectsCarousel } from './featured-projects-carousel';

export function FeaturedProjectsSection() {
  const t = useTranslations('featured');
  const locale = useLocale();

  return (
    <section className="relative mt-24 mb-12 xl:mb-48">
      <div className="container overflow-hidden">
        <div className="mx-auto mb-12 flex max-w-[400px] flex-col items-center justify-center text-center xl:mx-0 xl:h-[400px] xl:items-start xl:text-left">
          <h2 className="section-title mb-4">{t('title')}</h2>
          <p className="subtitle mb-8">{t('description')}</p>
          <Button asChild>
            <Link href="/projects">{t('all')}</Link>
          </Button>
        </div>

        <div className="top-0 right-0 xl:absolute xl:max-w-[1000px]">
          <FeaturedProjectsCarousel projects={getFeaturedProjects(locale)} />
        </div>
      </div>
    </section>
  );
}

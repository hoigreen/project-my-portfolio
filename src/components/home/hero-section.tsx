import { Download, Send } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { FaProjectDiagram } from 'react-icons/fa';
import { RiArrowDownSLine, RiBriefcase4Fill } from 'react-icons/ri';
import { CountUp } from '@/components/shared/count-up';
import { PortraitImage } from '@/components/shared/portrait-image';
import { SocialLinks } from '@/components/shared/social-links';
import { Button } from '@/components/ui/button';
import { profile } from '@/content/profile';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

function StatBadge({ icon, value, label, className }: { icon: ReactNode; value: number; label: string; className?: string }) {
  return (
    <div
      className={cn(
        'z-10 flex h-[68px] w-[200px] items-center gap-x-4 rounded-[10px] bg-white p-4 shadow-2xl dark:backdrop-blur-[44px]',
        className,
      )}
    >
      <div className="text-primary text-3xl">{icon}</div>
      <div className="flex items-center gap-x-2">
        <div className="text-primary text-4xl leading-none font-bold">
          <CountUp to={value} />
        </div>
        <div className="max-w-20 text-base font-medium text-black">{label}</div>
      </div>
    </div>
  );
}

export function HeroSection() {
  const t = useTranslations('hero');
  const tCommon = useTranslations('common');

  return (
    <section className="relative bg-[url(/home/home-bg.png)] bg-cover bg-bottom bg-no-repeat py-12 xl:h-[84vh] xl:pt-28 dark:bg-none">
      <div className="container">
        <div className="flex justify-between gap-x-8">
          <div className="mx-auto flex max-w-[600px] flex-col justify-center text-center xl:mx-0 xl:text-left">
            <p className="text-primary mb-4 text-sm font-semibold tracking-[4px] uppercase">{t('position')}</p>
            <h1 className="h1 mb-4">{t('title')}</h1>
            <p className="subtitle mx-auto max-w-[490px] pb-4 xl:mx-0 xl:mb-0">{t('description')}</p>

            <div className="mx-auto mb-12 flex flex-col gap-3 md:flex-row xl:mx-0">
              <Button asChild>
                <Link href="/contact">
                  {t('contact')}
                  <Send size={16} />
                </Link>
              </Button>
              <Button asChild variant="secondary">
                <a href={profile.cvPath} target="_blank" rel="noopener noreferrer">
                  {t('cv')}
                  <Download size={16} />
                </a>
              </Button>
            </div>

            <SocialLinks
              className="mx-auto gap-x-6 xl:mx-0"
              iconClassName="text-foreground hover:text-primary text-[22px] transition-all"
            />
          </div>

          <div className="relative hidden xl:flex">
            <StatBadge
              className="absolute top-[12%] -left-20"
              icon={<RiBriefcase4Fill />}
              value={profile.stats.experienceYears}
              label={t('experience')}
            />
            <StatBadge
              className="absolute top-[76%] -right-6 min-[1560px]:-right-20"
              icon={<FaProjectDiagram />}
              value={profile.stats.projects}
              label={t('projects')}
            />

            <div className="absolute -top-1 -right-2 h-[500px] w-[500px] bg-[url(/home/shape-2-light.svg)] bg-no-repeat dark:bg-[url(/home/shape-2-dark.svg)]" />

            <PortraitImage
              src="/home/developer.png"
              alt={tCommon('portraitAlt')}
              sizes="510px"
              className="h-[462px] w-[510px] bg-[url(/home/shape-1.svg)]"
            />
          </div>
        </div>
      </div>

      <div
        aria-label={t('scrollDown')}
        className="absolute bottom-12 left-1/2 hidden -translate-x-1/2 animate-bounce md:flex"
      >
        <RiArrowDownSLine className="text-primary text-3xl" aria-hidden />
      </div>
    </section>
  );
}

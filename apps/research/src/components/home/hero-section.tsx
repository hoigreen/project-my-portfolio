import { Download, Send } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { FaProjectDiagram } from 'react-icons/fa';
import { RiArrowDownSLine, RiBriefcase4Fill } from 'react-icons/ri';
import { CountUp } from '@hoigreen/ui/components/shared/count-up';
import { PortraitImage } from '@hoigreen/ui/components/shared/portrait-image';
import { SocialLinks } from '@hoigreen/ui/components/shared/social-links';
import { Button } from '@hoigreen/ui/components/ui/button';
import { profile } from '@/content/profile';
import { cn } from '@hoigreen/ui/lib/utils';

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
  return (
    <section className="relative bg-[url(/home/home-bg.png)] bg-cover bg-bottom bg-no-repeat py-12 xl:h-[84vh] xl:pt-28 dark:bg-none">
      <div className="container">
        <div className="flex justify-between gap-x-8">
          <div className="mx-auto flex max-w-[600px] flex-col justify-center text-center xl:mx-0 xl:text-left">
            <p className="text-primary mb-4 text-sm font-semibold tracking-[4px] uppercase">Fullstack Web Developer</p>
            <h1 className="h1 mb-4">Hello, my name is Truong Quoc Hoi</h1>
            <p className="subtitle mx-auto max-w-[490px] pb-4 xl:mx-0 xl:mb-0">
              Hello and welcome to my portfolio! I&apos;m a Fullstack Web Developer. Proficient in both front-end and
              back-end technologies, I specialize in creating seamless and engaging user experiences.
            </p>

            <div className="mx-auto mb-12 flex flex-col gap-3 md:flex-row xl:mx-0">
              <Button asChild>
                <Link href="/contact">
                  Contact for work
                  <Send size={16} />
                </Link>
              </Button>
              <Button asChild variant="secondary">
                <a href={profile.cvPath} target="_blank" rel="noopener noreferrer">
                  Get My CV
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
              label="Year Of Experience"
            />
            <StatBadge
              className="absolute top-[76%] -right-6 min-[1560px]:-right-20"
              icon={<FaProjectDiagram />}
              value={profile.stats.projects}
              label="Projects"
            />

            <div className="absolute -top-1 -right-2 h-[500px] w-[500px] bg-[url(/home/shape-2-light.svg)] bg-no-repeat dark:bg-[url(/home/shape-2-dark.svg)]" />

            <PortraitImage
              src="/home/developer.png"
              alt="Portrait of Truong Quoc Hoi"
              sizes="510px"
              className="h-[462px] w-[510px] bg-[url(/home/shape-1.svg)]"
            />
          </div>
        </div>
      </div>

      <div
        aria-label="Scroll down"
        className="absolute bottom-12 left-1/2 hidden -translate-x-1/2 animate-bounce md:flex"
      >
        <RiArrowDownSLine className="text-primary text-3xl" aria-hidden />
      </div>
    </section>
  );
}

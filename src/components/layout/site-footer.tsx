'use client';

import { SocialLinks } from '@/components/shared/social-links';
import { usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

export function SiteFooter() {
  const pathname = usePathname();

  return (
    <footer className={cn('pt-24 pb-6', pathname !== '/' && 'dark:bg-secondary bg-green-50')}>
      <div className="container flex flex-col items-center gap-y-12">
        <SocialLinks
          className="gap-x-6"
          iconClassName="text-primary text-xl transition-all hover:text-gray-700 dark:hover:text-white"
        />
        <p className="text-muted-foreground">HoiGreen - Truong Quoc Hoi</p>
      </div>
    </footer>
  );
}

'use client';

import { AlignJustify } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { SocialLinks } from '@/components/shared/social-links';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Logo } from './logo';
import { MainNav } from './main-nav';

export function MobileNav() {
  const t = useTranslations('nav');
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger aria-label={t('openMenu')} className="cursor-pointer">
        <AlignJustify />
      </SheetTrigger>
      <SheetContent>
        <SheetTitle className="sr-only">{t('menu')}</SheetTitle>
        <div className="flex h-full flex-col justify-between">
          <div className="flex flex-col items-center gap-y-8">
            <Logo onNavigate={close} />
            <MainNav
              onNavigate={close}
              className="flex w-full flex-col items-end gap-y-6"
              linkClassName="w-full py-2 text-right text-base md:py-4 md:text-lg"
            />
          </div>
          <SocialLinks className="justify-center gap-x-4" iconClassName="text-2xl" />
        </div>
      </SheetContent>
    </Sheet>
  );
}

'use client';

import { AlignJustify } from 'lucide-react';
import { useState } from 'react';
import { SocialLinks } from '../shared/social-links';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '../ui/sheet';
import { Logo } from './logo';
import { MainNav, type NavItem } from './main-nav';

export function MobileNav({ navItems }: { navItems: readonly NavItem[] }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger aria-label="Open menu" className="cursor-pointer">
        <AlignJustify />
      </SheetTrigger>
      <SheetContent>
        <SheetTitle className="sr-only">Navigation menu</SheetTitle>
        <div className="flex h-full flex-col justify-between">
          <div className="flex flex-col items-center gap-y-8">
            <Logo onNavigate={close} />
            <MainNav
              items={navItems}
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

'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { LocaleSwitcher } from './locale-switcher';
import { Logo } from './logo';
import { MainNav } from './main-nav';
import { MobileNav } from './mobile-nav';
import { ThemeToggle } from './theme-toggle';

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= 50);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-30 transition-all',
        scrolled ? 'dark:bg-accent bg-white py-4 shadow-lg' : 'bg-[#e6f3da] py-6 dark:bg-transparent',
      )}
    >
      <div className="container flex items-center justify-between">
        <Logo />

        <div className="flex items-center gap-x-4">
          <MainNav showIndicator className="hidden items-center gap-x-8 px-8 xl:flex" linkClassName="hover:text-primary" />
          <LocaleSwitcher />
          <ThemeToggle />
          <div className="xl:hidden">
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  );
}

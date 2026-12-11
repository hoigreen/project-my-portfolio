'use client';

import { useEffect, useState } from 'react';
import { cn } from '../../lib/utils';
import { Logo } from './logo';
import { MainNav, type NavItem } from './main-nav';
import { MobileNav } from './mobile-nav';
import { ThemeToggle } from './theme-toggle';

export function SiteHeader({ navItems }: { navItems: readonly NavItem[] }) {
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
        scrolled ? 'dark:bg-accent bg-white py-4 shadow-lg' : 'bg-header py-6',
      )}
    >
      <div className="container flex items-center justify-between">
        <Logo />

        <div className="flex items-center gap-x-4">
          <MainNav items={navItems} showIndicator className="hidden items-center gap-x-8 px-8 xl:flex" linkClassName="hover:text-primary" />
          <ThemeToggle />
          <div className="xl:hidden">
            <MobileNav navItems={navItems} />
          </div>
        </div>
      </div>
    </header>
  );
}

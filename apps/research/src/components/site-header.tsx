'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '@hoigreen/ui/components/layout/theme-toggle';
import { cn } from '@hoigreen/ui/lib/utils';
import { navItems } from '@/content/navigation';
import { site } from '@/content/site';

const isActive = (pathname: string, href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="bg-background/85 sticky top-0 z-30 border-b backdrop-blur">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-6 py-3">
        <Link href="/" className="font-serif text-lg font-semibold tracking-tight">
          {site.name}
        </Link>

        <div className="flex items-center gap-x-1">
          <nav aria-label="Main" className="-ml-3 flex items-center gap-x-1 overflow-x-auto sm:ml-0">
            {navItems.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'rounded-md px-3 py-1.5 text-sm whitespace-nowrap transition-colors',
                    active ? 'text-primary font-semibold' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

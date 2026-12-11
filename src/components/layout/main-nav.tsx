'use client';

import { motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { navItems } from '@/content/navigation';
import { Link, usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

interface MainNavProps {
  className?: string;
  linkClassName?: string;
  /** Renders the animated underline under the active link. */
  showIndicator?: boolean;
  onNavigate?: () => void;
}

export function MainNav({ className, linkClassName, showIndicator = false, onNavigate }: MainNavProps) {
  const t = useTranslations('nav');
  const pathname = usePathname();

  return (
    <nav className={className}>
      {navItems.map((item) => {
        const active = item.href === pathname;

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? 'page' : undefined}
            className={cn('relative transition-all', active && 'text-primary', linkClassName)}
          >
            {showIndicator && active && (
              <motion.span
                layoutId="nav-underline"
                initial={{ y: '-100%' }}
                animate={{ y: 0 }}
                transition={{ type: 'tween' }}
                className="bg-primary absolute top-full left-0 h-0.5 w-full rounded-full"
              />
            )}
            {t(item.key)}
          </Link>
        );
      })}
    </nav>
  );
}

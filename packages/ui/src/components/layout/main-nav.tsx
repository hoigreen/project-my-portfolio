'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '../../lib/utils';

export interface NavItem {
  href: string;
  label: string;
}

interface MainNavProps {
  items: readonly NavItem[];
  className?: string;
  linkClassName?: string;
  /** Renders the animated underline under the active link. */
  showIndicator?: boolean;
  onNavigate?: () => void;
}

export function MainNav({ items, className, linkClassName, showIndicator = false, onNavigate }: MainNavProps) {
  const pathname = usePathname();

  return (
    <nav className={className}>
      {items.map((item) => {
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
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

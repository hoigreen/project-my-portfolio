'use client';

import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { Fragment, useTransition } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { usePathname, useRouter } from '@/i18n/navigation';
import { type Locale, routing } from '@/i18n/routing';

const flags: Record<Locale, string> = {
  en: '/language/us.svg',
  vi: '/language/vi.svg',
};

export function LocaleSwitcher() {
  const t = useTranslations('localeSwitcher');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const changeLocale = (next: Locale) => {
    startTransition(() => router.replace(pathname, { locale: next }));
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={t('label')}
        disabled={isPending}
        className="flex items-center gap-x-2 outline-hidden max-sm:gap-x-0"
      >
        <Image src={flags[locale]} width={20} height={20} alt="" />
        <span className="max-sm:hidden">{t(locale)}</span>
      </DropdownMenuTrigger>

      <DropdownMenuContent>
        {routing.locales.map((item, index) => (
          <Fragment key={item}>
            {index > 0 && <DropdownMenuSeparator />}
            <DropdownMenuItem onSelect={() => changeLocale(item)}>
              <Image src={flags[item]} width={20} height={20} alt="" />
              {t(item)}
            </DropdownMenuItem>
          </Fragment>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

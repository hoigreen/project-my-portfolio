import type { Metadata } from 'next';
import { Playpen_Sans } from 'next/font/google';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ThemeProvider } from 'next-themes';
import NextTopLoader from 'nextjs-toploader';
import type { ReactNode } from 'react';
import { ScrollProgress } from '@/components/layout/scroll-progress';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { routing } from '@/i18n/routing';
import '../globals.css';

const playpenSans = Playpen_Sans({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-playpen-sans',
  display: 'swap',
});

interface LocaleLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocaleLayoutProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};

  const t = await getTranslations({ locale, namespace: 'metadata' });

  return {
    title: { default: t('title'), template: `%s | ${t('title')}` },
    description: t('description'),
    alternates: {
      languages: Object.fromEntries(routing.locales.map((item) => [item, `/${item}`])),
    },
  };
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);

  return (
    <html lang={locale} className={playpenSans.variable} suppressHydrationWarning>
      <body>
        <NextTopLoader color="#22c55e" showSpinner={false} />
        <NextIntlClientProvider>
          <ThemeProvider attribute="class" defaultTheme="light">
            <SiteHeader />
            <main>{children}</main>
            <SiteFooter />
            <ScrollProgress />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

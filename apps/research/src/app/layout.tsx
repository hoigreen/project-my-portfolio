import type { Metadata } from 'next';
import { Playpen_Sans } from 'next/font/google';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { ThemeProvider } from 'next-themes';
import NextTopLoader from 'nextjs-toploader';
import type { ReactNode } from 'react';
import { ScrollProgress } from '@hoigreen/ui/components/layout/scroll-progress';
import { SiteFooter } from '@hoigreen/ui/components/layout/site-footer';
import { SiteHeader } from '@hoigreen/ui/components/layout/site-header';
import { navItems } from '@/content/navigation';
import { site } from '@/content/site';
import './globals.css';

const playpenSans = Playpen_Sans({
  subsets: ['latin'],
  variable: '--font-playpen-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: { default: site.title, template: `%s | ${site.title}` },
  description: site.description,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={playpenSans.variable} suppressHydrationWarning>
      <body>
        <NextTopLoader color="var(--primary)" showSpinner={false} />
        <ThemeProvider attribute="class" defaultTheme="light">
          <SiteHeader navItems={navItems} />
          <main>{children}</main>
          <SiteFooter />
          <ScrollProgress />
        </ThemeProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}

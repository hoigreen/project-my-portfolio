import type { Metadata } from 'next';
import { Playpen_Sans } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
import NextTopLoader from 'nextjs-toploader';
import type { ReactNode } from 'react';
import { ScrollProgress } from '@/components/layout/scroll-progress';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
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
        <NextTopLoader color="#22c55e" showSpinner={false} />
        <ThemeProvider attribute="class" defaultTheme="light">
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <ScrollProgress />
        </ThemeProvider>
      </body>
    </html>
  );
}

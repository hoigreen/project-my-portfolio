import type { Metadata } from 'next';
import { Inter, Source_Serif_4 } from 'next/font/google';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { ThemeProvider } from 'next-themes';
import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { profile } from '@/content/profile';
import { site } from '@/content/site';
import './globals.css';

const inter = Inter({ subsets: ['latin', 'vietnamese'], variable: '--font-inter', display: 'swap' });
const sourceSerif = Source_Serif_4({ subsets: ['latin', 'vietnamese'], variable: '--font-source-serif', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s · ${site.title}` },
  description: site.description,
  openGraph: {
    type: 'profile',
    title: site.title,
    description: site.description,
    url: site.url,
    images: [{ url: profile.photo, width: 640, height: 640, alt: `Portrait of ${profile.name}` }],
  },
};

/** schema.org Person, so search engines can link the site to the ORCID and other profiles. */
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  alternateName: profile.nativeName,
  url: site.url,
  image: `${site.url}${profile.photo}`,
  email: `mailto:${profile.email}`,
  affiliation: { '@type': 'CollegeOrUniversity', name: 'University of Information Technology, VNU-HCM' },
  sameAs: profile.links.map((link) => link.href),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${sourceSerif.variable}`} suppressHydrationWarning>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        <ThemeProvider attribute="class" defaultTheme="light">
          <SiteHeader />
          <main className="mx-auto max-w-4xl px-6 pt-12">{children}</main>
          <SiteFooter />
        </ThemeProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}

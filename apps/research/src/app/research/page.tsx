import { ExternalLink } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader, Section } from '@/components/section';
import { directions, overview, researchIntro, thesis } from '@/content/research';

export const metadata: Metadata = { title: 'Research' };

export default function ResearchPage() {
  return (
    <>
      <PageHeader title="Research" description={researchIntro} />

      <div className="mt-8 space-y-4 leading-relaxed">
        {overview.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <Section title="Current work">
        <h3 className="font-serif text-xl leading-snug font-semibold">{thesis.title}</h3>
        <p className="text-muted-foreground mt-2 text-sm">{thesis.meta}</p>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
          {thesis.links.map((link) =>
            link.href.startsWith('/') ? (
              <Link key={link.href} href={link.href} className="text-primary hover:underline">
                {link.label}
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary inline-flex items-center gap-1 hover:underline"
              >
                {link.label}
                <ExternalLink className="size-3.5" aria-hidden />
              </a>
            ),
          )}
        </div>
      </Section>

      <Section title="Next directions">
        <ol className="space-y-5">
          {directions.map((direction, index) => (
            <li key={direction.title} className="grid grid-cols-[2rem_1fr] gap-x-3">
              <span className="text-primary font-serif text-xl leading-tight font-semibold">{index + 1}.</span>
              <div>
                <h3 className="font-semibold">{direction.title}</h3>
                <p className="mt-1 leading-relaxed">{direction.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}

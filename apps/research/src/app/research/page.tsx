import { ExternalLink } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader, Section } from '@/components/section';
import { directions, thesis } from '@/content/research';

export const metadata: Metadata = { title: 'Research' };

export default function ResearchPage() {
  return (
    <>
      <PageHeader
        title="Research"
        description="Making explanations of credit-risk models reliable enough to act on: evaluating models jointly on accuracy, financial cost and explanation stability, and modelling the uncertainty of explanations themselves."
      />

      <Section title="Directions">
        <ol className="space-y-6">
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

      <Section title="M.Sc. thesis">
        <h3 className="font-serif text-xl leading-snug font-semibold">{thesis.title}</h3>
        <p className="text-muted-foreground mt-1 text-sm italic">{thesis.titleNative}</p>
        <p className="text-muted-foreground mt-2 text-sm">
          {thesis.degree}, {thesis.institution}, {thesis.year}. Supervisors: {thesis.supervisors.join(' and ')}.
        </p>

        <p className="mt-5 leading-relaxed">{thesis.summary}</p>

        <h4 className="mt-8 mb-3 font-semibold">Evaluation framework</h4>
        <ol className="grid gap-4 sm:grid-cols-3">
          {thesis.axes.map((axis, index) => (
            <li key={axis.title} className="rounded-lg border p-4">
              <p className="text-primary text-xs font-semibold tracking-wider uppercase">Axis {index + 1}</p>
              <p className="mt-1 font-semibold">{axis.title}</p>
              <p className="text-muted-foreground mt-1 text-sm leading-relaxed">{axis.description}</p>
            </li>
          ))}
        </ol>
        <p className="mt-5 leading-relaxed">{thesis.setup}</p>

        <h4 className="mt-8 mb-3 font-semibold">Key findings</h4>
        <ul className="marker:text-primary/70 list-disc space-y-2 pl-5 leading-relaxed">
          {thesis.findings.map((finding) => (
            <li key={finding}>{finding}</li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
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
    </>
  );
}

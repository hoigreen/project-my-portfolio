import { Download, ExternalLink } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@hoigreen/ui/components/ui/button';
import { CvEntry } from '@/components/cv-entry';
import { PageHeader, Section } from '@/components/section';
import { certifications, education, experience, honors, languages, skills } from '@/content/cv';
import { profile } from '@/content/profile';
import { publications } from '@/content/publications';

export const metadata: Metadata = { title: 'CV' };

export default function CvPage() {
  return (
    <>
      <PageHeader title="Curriculum Vitae">
        {profile.cvPdf && (
          <Button asChild className="mt-5">
            <a href={profile.cvPdf} download>
              Download PDF
              <Download className="size-4" aria-hidden />
            </a>
          </Button>
        )}
      </PageHeader>

      <Section title="Education">
        <div className="space-y-8">
          {education.map((entry) => (
            <CvEntry
              key={entry.institution}
              title={entry.institution}
              subtitle={entry.degree}
              period={entry.period}
              location={entry.location}
              items={entry.details}
            />
          ))}
        </div>
      </Section>

      <Section title="Publications">
        <ol className="space-y-3 text-sm leading-relaxed">
          {publications.map((publication) => (
            <li key={publication.id}>
              {publication.authors.map((author) => author.name).join(', ')}. “{publication.title}.”{' '}
              <span className="italic">{publication.venue}</span>, {publication.year}.{' '}
              {publication.status && <span className="text-primary font-medium">{publication.status}.</span>}{' '}
              <Link href="/publications" className="text-primary hover:underline">
                Details
              </Link>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Research & professional experience">
        <div className="space-y-8">
          {experience.map((entry) => (
            <CvEntry
              key={entry.organization}
              title={entry.organization}
              subtitle={entry.role}
              period={entry.period}
              location={entry.location}
              items={entry.highlights}
            />
          ))}
        </div>
      </Section>

      <Section title="Skills">
        <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-[12rem_1fr]">
          {skills.map((group) => (
            <div key={group.title} className="contents">
              <dt className="font-semibold">{group.title}</dt>
              <dd className="text-muted-foreground">{group.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Certifications">
        <ul className="space-y-2 text-sm">
          {certifications.map((certification) => (
            <li key={certification.name} className="flex flex-wrap items-baseline justify-between gap-x-6">
              <span>
                <span className="font-semibold">{certification.name}</span>, {certification.issuer}
                {certification.href && (
                  <a
                    href={certification.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary ml-2 inline-flex items-center gap-1 hover:underline"
                  >
                    Credential
                    <ExternalLink className="size-3" aria-hidden />
                  </a>
                )}
              </span>
              <span className="text-muted-foreground tabular-nums">{certification.date}</span>
            </li>
          ))}
        </ul>
      </Section>

      <div className="grid gap-x-12 sm:grid-cols-2">
        <Section title="Honors">
          <ul className="space-y-2 text-sm">
            {honors.map((honor) => (
              <li key={honor}>{honor}</li>
            ))}
          </ul>
        </Section>

        <Section title="Languages">
          <ul className="space-y-2 text-sm">
            {languages.map((language) => (
              <li key={language.name}>
                <span className="font-semibold">{language.name}</span>: {language.level}
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </>
  );
}

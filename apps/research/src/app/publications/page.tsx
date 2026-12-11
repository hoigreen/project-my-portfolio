import type { Metadata } from 'next';
import { PublicationItem } from '@/components/publication-item';
import { PageHeader, Section } from '@/components/section';
import { profile } from '@/content/profile';
import { publicationsByYear } from '@/content/publications';

export const metadata: Metadata = { title: 'Publications' };

export default function PublicationsPage() {
  return (
    <>
      <PageHeader title="Publications">
        <p className="text-muted-foreground mt-3 text-sm">
          <sup>*</sup> Corresponding author. Also listed on{' '}
          <a
            href={`https://orcid.org/${profile.orcid}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            ORCID
          </a>
          .
        </p>
      </PageHeader>

      {publicationsByYear.map(({ year, items }) => (
        <Section key={year} title={String(year)} className="mt-10">
          <div className="space-y-8">
            {items.map((publication) => (
              <PublicationItem key={publication.id} publication={publication} />
            ))}
          </div>
        </Section>
      ))}
    </>
  );
}

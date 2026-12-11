'use client';

import { Check, Copy, ExternalLink } from 'lucide-react';
import { Fragment, useState } from 'react';
import { Button } from '@hoigreen/ui/components/ui/button';
import { cn } from '@hoigreen/ui/lib/utils';
import type { Publication } from '@/content/types';

type Panel = 'abstract' | 'bibtex' | null;

const smallButton = 'h-7 rounded px-2.5 text-xs';

function AuthorList({ authors }: { authors: Publication['authors'] }) {
  return (
    <p className="text-sm">
      {authors.map((author, index) => (
        <Fragment key={author.name}>
          {index > 0 && (index === authors.length - 1 ? ', and ' : ', ')}
          <span className={cn(author.self && 'decoration-primary/60 font-semibold underline underline-offset-4')}>
            {author.name}
          </span>
          {author.corresponding && <sup title="Corresponding author">*</sup>}
        </Fragment>
      ))}
    </p>
  );
}

export function PublicationItem({ publication }: { publication: Publication }) {
  const [panel, setPanel] = useState<Panel>(null);
  const [copied, setCopied] = useState(false);
  const toggle = (next: Exclude<Panel, null>) => setPanel((current) => (current === next ? null : next));

  const copyBibtex = async () => {
    await navigator.clipboard.writeText(publication.bibtex);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <article className="grid gap-3 sm:grid-cols-[7.5rem_1fr] sm:gap-6">
      <div>
        <span className="border-primary/30 bg-primary/10 border text-primary inline-block rounded px-2 py-1 text-xs font-semibold">
          {publication.venueShort}
        </span>
      </div>

      <div className="min-w-0">
        <h3 className="leading-snug font-semibold">{publication.title}</h3>
        <div className="mt-1.5 space-y-0.5">
          <AuthorList authors={publication.authors} />
          <p className="text-muted-foreground text-sm italic">
            {publication.venue}, {publication.year}.
          </p>
          {(publication.status || publication.note) && (
            <p className="text-sm">
              {publication.status && <span className="text-primary font-medium">{publication.status}.</span>}{' '}
              <span className="text-muted-foreground">{publication.note}</span>
            </p>
          )}
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <Button
            variant={panel === 'abstract' ? 'default' : 'outline'}
            className={smallButton}
            aria-expanded={panel === 'abstract'}
            onClick={() => toggle('abstract')}
          >
            Abstract
          </Button>
          <Button
            variant={panel === 'bibtex' ? 'default' : 'outline'}
            className={smallButton}
            aria-expanded={panel === 'bibtex'}
            onClick={() => toggle('bibtex')}
          >
            BibTeX
          </Button>
          {publication.links.map((link) => (
            <Button key={link.href} asChild variant="outline" className={smallButton}>
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
                <ExternalLink className="size-3" aria-hidden />
              </a>
            </Button>
          ))}
        </div>

        {panel === 'abstract' && (
          <div className="bg-muted/60 mt-3 rounded-md border p-4 text-sm leading-relaxed">
            <p>{publication.abstract}</p>
            <p className="text-muted-foreground mt-3">
              <span className="font-medium">Keywords:</span> {publication.keywords.join(' · ')}
            </p>
          </div>
        )}

        {panel === 'bibtex' && (
          <div className="relative mt-3">
            <pre className="bg-muted/60 overflow-x-auto rounded-md border p-4 pr-12 font-mono text-xs leading-relaxed">
              {publication.bibtex}
            </pre>
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-2 right-2 size-8"
              aria-label={copied ? 'Copied' : 'Copy BibTeX'}
              onClick={copyBibtex}
            >
              {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
            </Button>
          </div>
        )}
      </div>
    </article>
  );
}

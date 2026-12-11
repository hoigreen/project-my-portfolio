import type { ReactNode } from 'react';
import { cn } from '@hoigreen/ui/lib/utils';

interface SectionProps {
  title: string;
  /** Optional element on the right of the heading, e.g. a "view all" link. */
  action?: ReactNode;
  className?: string;
  children: ReactNode;
}

export function Section({ title, action, className, children }: SectionProps) {
  const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  return (
    <section aria-labelledby={id} className={cn('mt-14', className)}>
      <div className="mb-5 flex items-baseline justify-between gap-4 border-b pb-2">
        <h2 id={id} className="font-serif text-2xl font-semibold tracking-tight">
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export function PageHeader({ title, description, children }: { title: string; description?: string; children?: ReactNode }) {
  return (
    <header className="mb-4">
      <h1 className="font-serif text-4xl font-semibold tracking-tight">{title}</h1>
      {description && <p className="text-muted-foreground mt-3 max-w-2xl text-lg">{description}</p>}
      {children}
    </header>
  );
}

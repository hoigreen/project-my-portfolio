import type { Period } from '@/content/types';

export const formatPeriod = ({ from, to }: Period) => `${from} – ${to ?? 'present'}`;

interface CvEntryProps {
  title: string;
  subtitle: string;
  period: Period;
  location?: string;
  items: string[];
}

export function CvEntry({ title, subtitle, period, location, items }: CvEntryProps) {
  return (
    <div className="grid gap-x-6 gap-y-1 sm:grid-cols-[1fr_auto]">
      <div>
        <h3 className="font-semibold">{title}</h3>
        <p className="text-sm italic">{subtitle}</p>
      </div>
      <p className="text-muted-foreground text-sm tabular-nums sm:text-right">
        {formatPeriod(period)}
        {location && (
          <>
            <br className="hidden sm:block" />
            <span className="sm:hidden"> · </span>
            {location}
          </>
        )}
      </p>
      <ul className="marker:text-primary/70 mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed sm:col-span-2">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

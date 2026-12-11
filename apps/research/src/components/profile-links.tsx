import { Mail } from 'lucide-react';
import type { IconType } from 'react-icons';
import { FaOrcid } from 'react-icons/fa';
import { RiGithubFill, RiLinkedinBoxFill } from 'react-icons/ri';
import { cn } from '@hoigreen/ui/lib/utils';
import { profile } from '@/content/profile';

const icons: Record<string, IconType> = {
  ORCID: FaOrcid,
  GitHub: RiGithubFill,
  LinkedIn: RiLinkedinBoxFill,
};

/** Personal and university email plus the academic/social profiles, as icon + label links. */
export function ProfileLinks({ className }: { className?: string }) {
  const linkClassName =
    'text-muted-foreground hover:text-primary inline-flex items-center gap-1.5 text-sm transition-colors';

  return (
    <ul className={cn('flex flex-wrap items-center gap-x-5 gap-y-2', className)}>
      {[profile.email, profile.academicEmail].map((email) => (
        <li key={email}>
          <a href={`mailto:${email}`} className={linkClassName}>
            <Mail className="size-4" aria-hidden />
            {email}
          </a>
        </li>
      ))}
      {profile.links.map(({ label, href }) => {
        const Icon = icons[label];
        return (
          <li key={href}>
            <a href={href} target="_blank" rel="noopener noreferrer" className={linkClassName}>
              {Icon && <Icon className="size-4" aria-hidden />}
              {label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

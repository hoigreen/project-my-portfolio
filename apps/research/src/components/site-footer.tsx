import { Mail } from 'lucide-react';
import type { IconType } from 'react-icons';
import { FaOrcid } from 'react-icons/fa';
import { RiGithubFill, RiLinkedinBoxFill } from 'react-icons/ri';
import { profile } from '@/content/profile';
import { site } from '@/content/site';

const icons: Record<string, IconType> = {
  ORCID: FaOrcid,
  GitHub: RiGithubFill,
  LinkedIn: RiLinkedinBoxFill,
};

/** One compact row: copyright on the left, icon-only contact links on the right. Full addresses are on the About page. */
export function SiteFooter() {
  const iconClassName = 'text-muted-foreground hover:text-primary flex size-9 items-center justify-center rounded-md transition-colors';

  return (
    <footer className="mt-24 border-t">
      <div className="mx-auto flex max-w-4xl flex-col-reverse items-center gap-3 px-6 py-6 sm:flex-row sm:justify-between">
        <p className="text-muted-foreground text-center text-sm sm:text-left">
          © {new Date().getFullYear()} {site.name} · {profile.location}
        </p>
        <ul className="-mr-2 flex items-center gap-1">
          <li>
            <a href={`mailto:${profile.email}`} aria-label={`Email ${profile.email}`} title={profile.email} className={iconClassName}>
              <Mail className="size-[1.125rem]" aria-hidden />
            </a>
          </li>
          {profile.links.map(({ label, href }) => {
            const Icon = icons[label];
            return (
              <li key={href}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className={iconClassName}>
                  {Icon ? <Icon className="size-[1.125rem]" aria-hidden /> : label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </footer>
  );
}

import { socialLinks } from '@hoigreen/content/social';
import { cn } from '../../lib/utils';

interface SocialLinksProps {
  className?: string;
  iconClassName?: string;
}

export function SocialLinks({ className, iconClassName }: SocialLinksProps) {
  return (
    <ul className={cn('flex', className)}>
      {socialLinks.map(({ label, href, icon: Icon }) => (
        <li key={href}>
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={iconClassName}>
            <Icon aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}

import { profile } from '@/content/profile';
import { site } from '@/content/site';
import { ProfileLinks } from './profile-links';

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t">
      <div className="mx-auto flex max-w-4xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-muted-foreground text-sm">
          © {new Date().getFullYear()} {site.name} · {profile.location}
        </p>
        <ProfileLinks className="gap-x-4" />
      </div>
    </footer>
  );
}

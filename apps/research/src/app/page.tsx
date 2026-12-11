import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { ProfileLinks } from '@/components/profile-links';
import { PublicationItem } from '@/components/publication-item';
import { Section } from '@/components/section';
import { news } from '@/content/news';
import { profile } from '@/content/profile';
import { selectedPublications } from '@/content/publications';

export default function AboutPage() {
  return (
    <>
      <section className="flex flex-col-reverse gap-8 md:flex-row md:items-start md:justify-between md:gap-12">
        <div className="min-w-0 flex-1">
          <h1 className="font-serif text-4xl font-semibold tracking-tight md:text-5xl">{profile.name}</h1>
          <p className="text-muted-foreground mt-1">{profile.nativeName}</p>
          <p className="text-primary mt-4 text-lg font-medium">{profile.headline}</p>
          <p className="text-muted-foreground mt-1 text-sm">
            {profile.status} · {profile.affiliation}
          </p>

          <div className="mt-6 space-y-4 leading-relaxed">
            {profile.bio.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>

          <ProfileLinks className="mt-6" />
        </div>

        <Image
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          width={220}
          height={220}
          priority
          className="size-36 shrink-0 rounded-2xl border object-cover shadow-sm md:size-[220px]"
        />
      </section>

      <Section title="Research interests">
        <ul className="grid gap-4 sm:grid-cols-2">
          {profile.interests.map((interest) => (
            <li key={interest.title} className="rounded-lg border p-4">
              <h3 className="font-semibold">{interest.title}</h3>
              <p className="text-muted-foreground mt-1 text-sm leading-relaxed">{interest.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="News">
        <ul className="space-y-3">
          {news.map((item) => (
            <li key={item.text} className="grid gap-x-6 gap-y-0.5 text-sm sm:grid-cols-[6rem_1fr]">
              <span className="text-muted-foreground font-medium tabular-nums">{item.date}</span>
              <span className="leading-relaxed">
                {item.href ? (
                  <Link href={item.href} className="decoration-primary/40 hover:text-primary underline underline-offset-4">
                    {item.text}
                  </Link>
                ) : (
                  item.text
                )}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        title="Selected publications"
        action={
          <Link href="/publications" className="text-primary inline-flex items-center gap-1 text-sm font-medium hover:underline">
            All publications
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        }
      >
        <div className="space-y-8">
          {selectedPublications.map((publication) => (
            <PublicationItem key={publication.id} publication={publication} />
          ))}
        </div>
      </Section>
    </>
  );
}

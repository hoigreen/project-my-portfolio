import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ProjectGallery } from '@/components/projects/project-gallery';
import { getProjectCategories, getProjects } from '@/content/projects';
import type { Locale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: 'projects' });
  return { title: t('title') };
}

export default async function ProjectsPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations('projects');

  return (
    <section className="min-h-screen pt-12">
      <div className="container">
        <h1 className="section-title mx-auto mb-8 text-center xl:mb-16">{t('title')}</h1>
        <ProjectGallery projects={getProjects(locale)} categories={getProjectCategories()} />
      </div>
    </section>
  );
}

import { Download } from 'lucide-react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { CvViewer } from '@/components/cv/cv-viewer';
import { Button } from '@/components/ui/button';
import { profile } from '@/content/profile';
import type { Locale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: 'cv' });
  return { title: t('title') };
}

export default async function CvPage({ params }: Props) {
  setRequestLocale((await params).locale as Locale);
  const t = await getTranslations('cv');

  return (
    <section className="min-h-screen pt-12">
      <div className="container">
        <h1 className="section-title mx-auto mb-8 text-center xl:mb-16">{t('title')}</h1>

        <div className="mx-auto mb-8 max-w-[1000px] xl:mb-16">
          <CvViewer file={profile.cvPath} />
        </div>

        <div className="mb-12 flex justify-center">
          <Button asChild>
            <a href={profile.cvPath} download>
              {t('download')}
              <Download size={16} />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

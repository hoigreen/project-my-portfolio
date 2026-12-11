import { MailIcon, PhoneCall } from 'lucide-react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ContactForm } from '@/components/contact/contact-form';
import { profile } from '@/content/profile';
import type { Locale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: 'contact' });
  return { title: t('title') };
}

export default async function ContactPage({ params }: Props) {
  setRequestLocale((await params).locale as Locale);
  const t = await getTranslations('contact');
  const tCommon = await getTranslations('common');

  return (
    <section>
      <div className="container">
        <h1 className="section-title mx-auto mb-8 text-center xl:mb-16">{t('title')}</h1>

        <div className="grid grid-cols-1 gap-4 pt-12 xl:grid-cols-2">
          <div className="flex flex-col justify-center">
            <div className="mb-4 flex items-center gap-x-4 text-lg">
              <span className="bg-primary h-0.5 w-5" />
              <div>
                {t('hello')}, <span className="text-primary text-2xl font-bold">{tCommon('name')}</span>
              </div>
            </div>
            <h2 className="h1 mb-8 max-w-lg">{t('heading')}</h2>
            <p className="subtitle max-w-[400px]">{t('description')}</p>
          </div>

          <div className="hidden w-full bg-[url(/contact/contact-illustration.svg)] bg-contain bg-center bg-no-repeat xl:flex" />
        </div>

        <div className="mb-24 grid grid-cols-1 xl:mb-48 xl:grid-cols-2">
          <ul className="flex flex-col gap-y-4 text-base xl:mb-24 xl:gap-y-12 xl:text-lg">
            <li>
              <a href={`mailto:${profile.email}`} className="hover:text-primary flex items-center gap-x-8 transition-colors">
                <MailIcon size={18} aria-hidden />
                {profile.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:${profile.phone.replaceAll(' ', '')}`}
                className="hover:text-primary flex items-center gap-x-8 transition-colors"
              >
                <PhoneCall size={18} aria-hidden />
                {profile.phoneDisplay}
              </a>
            </li>
          </ul>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}

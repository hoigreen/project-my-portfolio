import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';

export default function NotFound() {
  const t = useTranslations('notFound');

  return (
    <section className="flex min-h-[60vh] items-center">
      <div className="container flex flex-col items-center text-center">
        <p className="text-primary mb-4 text-6xl font-bold">404</p>
        <h1 className="h2 mb-4">{t('title')}</h1>
        <p className="subtitle">{t('description')}</p>
        <Button asChild>
          <Link href="/">{t('back')}</Link>
        </Button>
      </div>
    </section>
  );
}

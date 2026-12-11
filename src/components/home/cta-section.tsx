import { Send } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';

export function CtaSection() {
  const t = useTranslations('cta');

  return (
    <section className="dark:bg-secondary bg-green-50 py-24">
      <div className="container flex flex-col items-center">
        <h2 className="h2 mb-12 text-center">{t('title')}</h2>
        <p className="subtitle text-center">{t('description')}</p>
        <Button asChild>
          <Link href="/contact">
            {t('button')}
            <Send size={24} />
          </Link>
        </Button>
      </div>
    </section>
  );
}

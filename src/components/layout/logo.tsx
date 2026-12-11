import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export function Logo({ onNavigate }: { onNavigate?: () => void }) {
  const t = useTranslations('common');

  return (
    <Link href="/" onClick={onNavigate}>
      <Image src="/logo.png" width={100} height={40} alt={t('logoAlt')} priority />
    </Link>
  );
}

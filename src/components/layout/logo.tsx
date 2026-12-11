import Image from 'next/image';
import Link from 'next/link';

export function Logo({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link href="/" onClick={onNavigate}>
      <Image src="/logo.png" width={100} height={40} alt="HoiGreen portfolio logo" priority />
    </Link>
  );
}

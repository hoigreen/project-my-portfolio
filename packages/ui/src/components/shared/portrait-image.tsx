import Image from 'next/image';
import { cn } from '../../lib/utils';

interface PortraitImageProps {
  src: string;
  alt: string;
  className?: string;
  sizes: string;
}

export function PortraitImage({ src, alt, className, sizes }: PortraitImageProps) {
  return (
    <div className={cn('relative bg-no-repeat', className)}>
      <Image src={src} alt={alt} fill priority sizes={sizes} className="object-contain" />
    </div>
  );
}

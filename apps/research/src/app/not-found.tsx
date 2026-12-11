import Link from 'next/link';
import { Button } from '@hoigreen/ui/components/ui/button';

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center">
      <div className="container flex flex-col items-center text-center">
        <p className="text-primary mb-4 text-6xl font-bold">404</p>
        <h1 className="h2 mb-4">Page not found</h1>
        <p className="subtitle">The page you are looking for does not exist or has been moved.</p>
        <Button asChild>
          <Link href="/">Back to home</Link>
        </Button>
      </div>
    </section>
  );
}

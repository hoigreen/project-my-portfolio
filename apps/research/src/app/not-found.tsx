import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="py-24 text-center">
      <p className="text-primary font-serif text-6xl font-semibold">404</p>
      <h1 className="mt-4 font-serif text-2xl font-semibold">Page not found</h1>
      <p className="text-muted-foreground mt-2">The page you are looking for does not exist or has moved.</p>
      <Link href="/" className="text-primary mt-6 inline-block font-medium hover:underline">
        Back to the home page
      </Link>
    </section>
  );
}

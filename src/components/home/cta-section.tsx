import { Send } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function CtaSection() {
  return (
    <section className="dark:bg-secondary bg-green-50 py-24">
      <div className="container flex flex-col items-center">
        <h2 className="h2 mb-12 text-center">Ready to elevate your digital experience?</h2>
        <p className="subtitle text-center">
          Let&apos;s collaborate on innovative software solutions that drive results. Whether you have a specific project in
          mind or just want to explore the possibilities, I&apos;m here to help. Contact me to start the conversation.
        </p>
        <Button asChild>
          <Link href="/contact">
            Contact me for work
            <Send size={24} />
          </Link>
        </Button>
      </div>
    </section>
  );
}

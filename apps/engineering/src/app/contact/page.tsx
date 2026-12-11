import { MailIcon, PhoneCall } from 'lucide-react';
import type { Metadata } from 'next';
import { ContactForm } from '@hoigreen/ui/components/contact/contact-form';
import { profile } from '@/content/profile';
import { site } from '@/content/site';

export const metadata: Metadata = { title: 'Contact me' };

export default function ContactPage() {
  return (
    <section>
      <div className="container">
        <h1 className="section-title mx-auto mb-8 text-center xl:mb-16">Contact me</h1>

        <div className="grid grid-cols-1 gap-4 pt-12 xl:grid-cols-2">
          <div className="flex flex-col justify-center">
            <div className="mb-4 flex items-center gap-x-4 text-lg">
              <span className="bg-primary h-0.5 w-5" />
              <div>
                Say Hello with me, <span className="text-primary text-2xl font-bold">{site.name}</span>
              </div>
            </div>
            <h2 className="h1 mb-8 max-w-lg">Contact with me for work together.</h2>
            <p className="subtitle max-w-[400px]">
              Thanks for stopping by. If you have something to share, suggest, or just want to chat, feel free to get in
              touch with me through the following:
            </p>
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

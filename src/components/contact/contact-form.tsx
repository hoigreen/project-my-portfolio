'use client';

import { useForm, ValidationError } from '@formspree/react';
import { MailIcon, MessageCircleIcon, Send, User } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { profile } from '@/content/profile';

export function ContactForm() {
  const t = useTranslations('contact.form');
  const [state, handleSubmit] = useForm(profile.formspreeId);

  return (
    <form onSubmit={handleSubmit} className="mt-16 flex flex-col gap-y-4 xl:mt-0">
      <h2 className="section-title mx-auto mb-8 text-center xl:mb-16">{t('title')}</h2>

      {state.succeeded ? (
        <p role="status" className="border-primary/40 text-primary rounded-md border p-6 text-center text-lg">
          {t('success')}
        </p>
      ) : (
        <>
          <label className="relative flex items-center">
            <span className="sr-only">{t('name')}</span>
            <Input type="text" name="name" autoComplete="name" placeholder={t('name')} required />
            <User size={18} className="absolute right-6" aria-hidden />
          </label>

          <label className="relative flex items-center">
            <span className="sr-only">{t('email')}</span>
            <Input type="email" name="email" autoComplete="email" placeholder={t('email')} required />
            <MailIcon size={18} className="absolute right-6" aria-hidden />
          </label>
          <ValidationError field="email" prefix="Email" errors={state.errors} className="text-destructive text-sm" />

          <label className="relative flex items-center">
            <span className="sr-only">{t('message')}</span>
            <Textarea rows={12} spellCheck name="message" placeholder={t('message')} required />
            <MessageCircleIcon size={18} className="absolute top-3 right-6" aria-hidden />
          </label>
          <ValidationError field="message" prefix="Message" errors={state.errors} className="text-destructive text-sm" />

          {state.errors && !state.submitting && (
            <p role="alert" className="text-destructive text-sm">
              {t('error')}
            </p>
          )}

          <Button type="submit" disabled={state.submitting} className="mx-auto max-w-[166px] xl:mr-0 xl:ml-auto">
            {state.submitting ? t('sending') : t('submit')}
            <Send size={18} />
          </Button>
        </>
      )}
    </form>
  );
}

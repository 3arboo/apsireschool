import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Instagram,
  Facebook,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { PageHero } from '@/components/sections/PageHero';
import { SITE } from '@/utils/constants';
import { USE_MOCK_API, simulateLatency } from '@/services/api/client';
import { cn } from '@/utils/cn';

const contactSchema = z.object({
  name: z.string().trim().min(3),
  message: z.string().trim().min(10),
});

type ContactValues = z.infer<typeof contactSchema>;

const inputCls = (hasError: boolean) =>
  cn(
    'w-full rounded-xl border bg-gray-50 px-4 py-3 text-charcoal-900 outline-none transition placeholder:text-charcoal-300',
    hasError
      ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-100'
      : 'border-gray-200 focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-100'
  );

export default function ContactPage() {
  const { t } = useI18n();
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(contactSchema) as any,
    mode: 'onTouched',
    defaultValues: { name: '', message: '' },
  });

  async function onSubmit(values: ContactValues) {
    setSending(true);
    setError(false);
    try {
      if (USE_MOCK_API) {
        await simulateLatency(900);
      } else {
        const res = await fetch(`${import.meta.env.VITE_API_BASE_URL ?? ''}/contact/`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values),
        });
        if (!res.ok) throw new Error(String(res.status));
      }
      setSent(true);
      reset();
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  }

  const infoItems = [
    { icon: MapPin, label: t('contact.address'), value: t('contact.addressValue'), href: undefined },
    { icon: Phone, label: t('common.phone'), value: SITE.phone, href: `tel:${SITE.phoneInternational}` },
    { icon: Clock, label: t('contact.hours'), value: t('contact.hoursValue'), href: undefined },
    { icon: Instagram, label: t('common.instagram'), value: `@${SITE.instagram}`, href: SITE.instagramUrl },
    { icon: Facebook, label: t('common.facebook'), value: 'ASPIRE SCHOOL', href: SITE.facebookUrl },
  ];

  return (
    <>
      <PageHero title={t('contact.title')} subtitle={t('contact.subtitle')} />

      <section className="section-padding bg-white">
        <div className="container-app grid gap-10 lg:grid-cols-5 lg:gap-14">
          {/* Info */}
          <div className="space-y-4 lg:col-span-2">
            <h2 className="font-display text-2xl font-extrabold text-charcoal-900">{t('contact.infoTitle')}</h2>

            {infoItems.map(({ icon: Icon, label, value, href }) => {
              const content = (
                <>
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-700 group-hover:text-white">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-wide text-charcoal-400">{label}</span>
                    <span className="block font-semibold text-charcoal-800">{value}</span>
                  </span>
                </>
              );
              return href ? (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-4 transition hover:shadow-card"
                >
                  {content}
                </a>
              ) : (
                <div key={label} className="group flex items-center gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-4">
                  {content}
                </div>
              );
            })}

            <a
              href={SITE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-green-500 px-5 py-4 font-bold text-white shadow-card transition hover:bg-green-600"
            >
              <MessageCircle className="size-5" aria-hidden />
              {t('contact.whatsappCta')}
            </a>

            <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
              <a
                href={`mailto:contact@aspire-school.dz`}
                className="flex items-center gap-3 text-sm font-semibold text-charcoal-700 transition hover:text-brand-700"
              >
                <Mail className="size-5 text-brand-600" aria-hidden />
                <span dir="ltr">contact@aspire-school.dz</span>
              </a>
            </div>
          </div>

          {/* Form + map */}
          <div className="space-y-6 lg:col-span-3">
            <div className="rounded-3xl border border-gray-100 bg-gray-50 p-6 shadow-card sm:p-8">
              <h2 className="mb-5 font-display text-xl font-extrabold text-charcoal-900">{t('contact.formTitle')}</h2>

              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center gap-3 rounded-2xl border border-green-100 bg-green-50 p-8 text-center"
                  role="status"
                >
                  <CheckCircle2 className="size-12 text-green-600" aria-hidden />
                  <h3 className="font-display text-xl font-extrabold text-charcoal-900">{t('contact.sentTitle')}</h3>
                  <p className="max-w-sm text-sm text-charcoal-600">{t('contact.sentBody')}</p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-2 rounded-xl bg-brand-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-600"
                  >
                    {t('contact.formTitle')}
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-bold text-charcoal-700">{t('contact.name')}</span>
                    <input
                      {...register('name')}
                      className={inputCls(!!errors.name)}
                      placeholder={t('contact.namePlaceholder')}
                      autoComplete="name"
                    />
                    {errors.name && (
                      <span role="alert" className="mt-1.5 flex items-center gap-1 text-xs font-bold text-red-600">
                        <AlertTriangle className="size-3.5" aria-hidden />
                        {t('validation.fullNameMin')}
                      </span>
                    )}
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block text-sm font-bold text-charcoal-700">{t('contact.message')}</span>
                    <textarea
                      {...register('message')}
                      rows={5}
                      className={inputCls(!!errors.message)}
                      placeholder={t('contact.messagePlaceholder')}
                    />
                    {errors.message && (
                      <span role="alert" className="mt-1.5 flex items-center gap-1 text-xs font-bold text-red-600">
                        <AlertTriangle className="size-3.5" aria-hidden />
                        {t('validation.messageMin')}
                      </span>
                    )}
                  </label>

                  {error && (
                    <div role="alert" className="flex items-center gap-2 rounded-xl border border-red-100 bg-red-50 p-4 text-sm font-bold text-red-700">
                      <AlertTriangle className="size-5 shrink-0" aria-hidden />
                      {t('common.error')}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-700 px-6 py-3.5 font-bold text-white shadow-card transition hover:bg-brand-600 disabled:opacity-60 sm:w-auto"
                  >
                    <Send className="size-5 rtl:rotate-180" aria-hidden />
                    {sending ? t('contact.sending') : t('contact.send')}
                  </button>
                </form>
              )}
            </div>

            {/* Google Maps location */}
            <div className="overflow-hidden rounded-3xl border border-gray-100 shadow-card">
              <div className="bg-brand-gradient px-6 py-4">
                <h2 className="flex items-center gap-2 font-display text-lg font-extrabold text-white">
                  <MapPin className="size-5" aria-hidden />
                  {t('contact.mapTitle')}
                </h2>
              </div>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3332.492495298686!2d6.8525040119430605!3d33.35820617331572!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x125911151d13d3df%3A0x8bd58dde94e629a8!2zQVNQSVJFIFNDSE9PTCB8INij2LPYqNin2YrYsSDYs9mD2YjZhA!5e0!3m2!1sfr!2sdz!4v1797237546344!5m2!1sfr!2sdz"
                title={t('contact.mapTitle')}
                className="block aspect-[16/8] w-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        </div>
      </section>

    </>
  );
}

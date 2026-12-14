import { ArrowRight } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { ROUTES, SITE } from '@/utils/constants';
import { LinkButton, AnchorButton } from '@/components/ui/Button';
import { MessageCircle } from 'lucide-react';

export function CtaSection() {
  const { t } = useI18n();

  return (
    <section className="bg-hero-gradient relative overflow-hidden">
      <div className="decorative-grid absolute inset-0" aria-hidden />
      <div className="container-app relative flex flex-col items-center gap-6 py-20 text-center md:py-24">
        <h2 className="max-w-2xl font-display text-3xl font-black leading-[120%] text-white text-balance md:text-4xl">
          {t('home.ctaTitle')}
        </h2>
        <p className="max-w-xl leading-[170%] text-white/75">{t('home.ctaSubtitle')}</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <LinkButton to={ROUTES.register} variant="gold" size="lg" icon={<ArrowRight className="size-5 rtl:rotate-180" aria-hidden />}>
            {t('common.registerNow')}
          </LinkButton>
          <AnchorButton
            href={SITE.whatsappUrl}
            external
            variant="white"
            size="lg"
            icon={<MessageCircle className="size-5" aria-hidden />}
          >
            {t('contact.whatsappCta')}
          </AnchorButton>
        </div>
      </div>
    </section>
  );
}

import { GraduationCap } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';

export function PageHero({ title, subtitle }: { title: string; subtitle?: string }) {
  const { t } = useI18n();

  return (
    <section className="bg-hero-gradient relative overflow-hidden">
      <div className="decorative-grid absolute inset-0" aria-hidden />
      <div className="container-app relative flex flex-col items-center gap-3 py-14 text-center md:py-20">
        <span className="flex size-14 items-center justify-center rounded-2xl bg-white/10 backdrop-blur">
          <GraduationCap className="size-8 text-gold-400" aria-hidden />
        </span>
        <h1 className="max-w-3xl font-display text-3xl font-black leading-[120%] text-white text-balance md:text-5xl">
          {title}
        </h1>
        {subtitle && <p className="max-w-2xl text-white/75 md:text-lg">{subtitle}</p>}
        <span className="sr-only">{t('footer.knowledgeIsPower')}</span>
      </div>
    </section>
  );
}

import { LinkButton } from '@/components/ui/Button';
import { useI18n } from '@/i18n/I18nProvider';
import { ROUTES } from '@/utils/constants';
import { Compass } from 'lucide-react';

export default function NotFoundPage() {
  const { t } = useI18n();

  return (
    <section className="bg-hero-gradient relative overflow-hidden">
      <div className="decorative-grid absolute inset-0" aria-hidden />
      <div className="container-app relative flex min-h-[60vh] flex-col items-center justify-center gap-5 py-20 text-center">
        <span className="flex size-16 items-center justify-center rounded-2xl bg-white/10 backdrop-blur">
          <Compass className="size-9 text-gold-400" aria-hidden />
        </span>
        <p className="font-display text-6xl font-black text-gold-400">404</p>
        <h1 className="font-display text-2xl font-extrabold text-white md:text-3xl">{t('notFound.title')}</h1>
        <p className="max-w-md text-white/70">{t('notFound.body')}</p>
        <LinkButton to={ROUTES.home} variant="gold" size="lg">
          {t('notFound.cta')}
        </LinkButton>
      </div>
    </section>
  );
}

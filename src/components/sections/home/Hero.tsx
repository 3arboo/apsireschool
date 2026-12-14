import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { ROUTES, SITE } from '@/utils/constants';
import { LinkButton } from '@/components/ui/Button';

export function Hero() {
  const { t } = useI18n();

  return (
    <section className="bg-hero-gradient relative overflow-hidden">
      <div className="decorative-grid absolute inset-0" aria-hidden />
      <div
        className="absolute -top-24 rounded-full bg-magenta-500/30 blur-3xl ltr:-right-24 rtl:-left-24 size-96"
        aria-hidden
      />
      <div
        className="absolute -bottom-32 rounded-full bg-gold-400/20 blur-3xl ltr:-left-32 rtl:-right-32 size-96"
        aria-hidden
      />

      <div className="container-app relative flex flex-col items-center gap-10 py-20 text-center md:py-28 lg:flex-row lg:justify-between lg:text-start">
        <div className="max-w-2xl">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-bold text-gold-300 backdrop-blur"
          >
            <Sparkles className="size-4" aria-hidden />
            {t('hero.badge')}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl font-black leading-[120%] text-white text-balance sm:text-5xl lg:text-6xl"
          >
            {t('hero.title')}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-5 text-base leading-[170%] text-white/80 md:text-lg"
          >
            {t('hero.subtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <LinkButton to={ROUTES.programs} variant="gold" size="lg" icon={<ArrowRight className="size-5 rtl:rotate-180" aria-hidden />}>
              {t('hero.ctaPrimary')}
            </LinkButton>
            <LinkButton to={ROUTES.register} variant="white" size="lg">
              {t('hero.ctaSecondary')}
            </LinkButton>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="mt-6 text-sm text-white/60"
          >
            {t('hero.trustedLabel')}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.25, duration: 0.5 }}
          className="relative hidden w-full max-w-md lg:block"
        >
          <div className="overflow-hidden rounded-3xl border border-white/20 shadow-2xl">
            <img
              src="https://images.pexels.com/photos/8199168/pexels-photo-8199168.jpeg?auto=compress&cs=tinysrgb&w=900"
              alt=""
              className="aspect-[4/3] w-full object-cover"
              loading="eager"
            />
          </div>
          <div className="absolute -bottom-6 rounded-2xl bg-white p-4 shadow-card-hover ltr:-left-8 rtl:-right-8">
            <p className="text-xs font-bold uppercase tracking-wider text-charcoal-500">{SITE.slogan}</p>
            <p className="font-display text-xl font-black text-brand-700">المعرفة قوة</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

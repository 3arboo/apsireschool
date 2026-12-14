import { CheckCircle2, GraduationCap } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { ROUTES } from '@/utils/constants';
import { LinkButton } from '@/components/ui/Button';

export function IntroSection() {
  const { t } = useI18n();

  return (
    <section className="section-padding bg-white">
      <div className="container-app grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative">
          <img
            src="https://images.pexels.com/photos/7092447/pexels-photo-7092447.jpeg?auto=compress&cs=tinysrgb&w=900"
            alt=""
            loading="lazy"
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-card"
          />
          <div className="absolute -bottom-6 flex items-center gap-3 rounded-2xl bg-brand-700 p-4 text-white shadow-card-hover ltr:-right-4 rtl:-left-4">
            <GraduationCap className="size-8 text-gold-400" aria-hidden />
            <div className="leading-tight">
              <p className="font-display text-2xl font-black">ASPIRE</p>
              <p className="text-xs font-bold text-gold-300">{t('footer.knowledgeIsPower')}</p>
            </div>
          </div>
        </div>

        <div>
          <span className="mb-3 inline-block rounded-full bg-brand-50 px-4 py-1 text-sm font-bold text-brand-700">
            {t('home.introKicker')}
          </span>
          <h2 className="font-display text-3xl font-extrabold leading-[120%] text-charcoal-900 md:text-4xl">
            {t('home.introTitle')}
          </h2>
          <p className="mt-4 leading-[170%] text-charcoal-600">{t('home.introBody')}</p>

          <ul className="mt-6 space-y-3">
            {['home.introBullet1', 'home.introBullet2', 'home.introBullet3'].map((key) => (
              <li key={key} className="flex items-start gap-3 font-semibold text-charcoal-700">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-gold-500" aria-hidden />
                {t(key)}
              </li>
            ))}
          </ul>

          <LinkButton to={ROUTES.about} className="mt-8">
            {t('home.introCta')}
          </LinkButton>
        </div>
      </div>
    </section>
  );
}

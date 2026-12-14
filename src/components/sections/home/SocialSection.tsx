import { Instagram } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { SITE } from '@/utils/constants';
import { galleryData } from '@/data/mockData';

export function SocialSection() {
  const { t } = useI18n();

  return (
    <section className="section-padding bg-white">
      <div className="container-app">
        <div className="mb-10 flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-start">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-charcoal-900 md:text-3xl">{t('home.socialTitle')}</h2>
            <p className="mt-1.5 text-charcoal-500">{t('home.socialSubtitle')}</p>
          </div>
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-tr from-gold-500 via-magenta-500 to-brand-600 px-6 py-3 font-bold text-white shadow-card transition hover:opacity-90"
          >
            <Instagram className="size-5" aria-hidden />
            {t('home.socialFollow')} @{SITE.instagram}
          </a>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6 lg:gap-3">
          {galleryData.slice(8, 14).map((item) => (
            <a
              key={item.id}
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden rounded-xl"
              aria-label={t('home.socialTitle')}
            >
              <img
                src={item.image}
                alt=""
                loading="lazy"
                className="size-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-brand-700/0 opacity-0 transition-all group-hover:bg-brand-700/40 group-hover:opacity-100">
                <Instagram className="size-6 text-white" aria-hidden />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

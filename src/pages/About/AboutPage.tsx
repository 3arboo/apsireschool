import { motion } from 'framer-motion';
import {
  Award,
  Eye,
  Flag,
  HeartHandshake,
  Landmark,
  Lightbulb,
  ShieldCheck,
  Target,
  Users,
} from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { PageHero } from '@/components/sections/PageHero';
import { SectionHeading } from '@/components/ui/Feedback';
import { TeamSection } from '@/components/sections/home/TeamSection';
import { GalleryPreviewSection } from '@/components/sections/home/GalleryPreviewSection';

const VALUES = [
  { icon: Award, key: '1' },
  { icon: HeartHandshake, key: '2' },
  { icon: ShieldCheck, key: '3' },
  { icon: Lightbulb, key: '4' },
];

const FACILITIES = [
  { icon: Landmark, key: '1' },
  { icon: Users, key: '2' },
  { icon: Target, key: '3' },
  { icon: Flag, key: '4' },
];

export default function AboutPage() {
  const { t } = useI18n();

  return (
    <>
      <PageHero title={t('about.title')} subtitle={t('about.subtitle')} />

      {/* Story */}
      <section className="section-padding bg-white">
        <div className="container-app grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="mb-3 inline-block rounded-full bg-brand-50 px-4 py-1 text-sm font-bold text-brand-700">
              {t('about.storyKicker')}
            </span>
            <h2 className="font-display text-3xl font-extrabold leading-[120%] text-charcoal-900 md:text-4xl">
              {t('about.storyTitle')}
            </h2>
            <p className="mt-5 leading-[170%] text-charcoal-600">{t('about.storyBody1')}</p>
            <p className="mt-3 leading-[170%] text-charcoal-600">{t('about.storyBody2')}</p>
            <p className="mt-5 rounded-xl border border-gold-200 bg-gold-50 p-4 text-sm leading-relaxed text-gold-600">
              {t('about.note')}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.pexels.com/photos/5905527/pexels-photo-5905527.jpeg?auto=compress&cs=tinysrgb&w=700"
              alt=""
              loading="lazy"
              className="aspect-[3/4] w-full rounded-2xl object-cover shadow-card"
            />
            <img
              src="https://images.pexels.com/photos/31367502/pexels-photo-31367502.jpeg?auto=compress&cs=tinysrgb&w=700"
              alt=""
              loading="lazy"
              className="mt-8 aspect-[3/4] w-full rounded-2xl object-cover shadow-card"
            />
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-gray-50">
        <div className="container-app grid gap-6 md:grid-cols-2">
          {[
            { icon: Eye, kicker: 'about.visionKicker', title: 'about.visionTitle', body: 'about.visionBody' },
            { icon: Target, kicker: 'about.missionKicker', title: 'about.missionTitle', body: 'about.missionBody' },
          ].map(({ icon: Icon, kicker, title, body }) => (
            <motion.div
              key={kicker}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4 }}
              className="rounded-3xl border border-gray-100 bg-white p-8 shadow-card"
            >
              <span className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-brand-gradient">
                <Icon className="size-7 text-white" aria-hidden />
              </span>
              <span className="text-sm font-bold text-gold-500">{t(kicker)}</span>
              <h3 className="mt-1 font-display text-2xl font-extrabold text-charcoal-900">{t(title)}</h3>
              <p className="mt-3 leading-[170%] text-charcoal-600">{t(body)}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-white">
        <div className="container-app">
          <SectionHeading kicker={t('about.valuesKicker')} title={t('about.valuesTitle')} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ icon: Icon, key }) => (
              <div
                key={key}
                className="group rounded-2xl border border-gray-100 bg-gray-50 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
              >
                <span className="mb-4 flex size-12 items-center justify-center rounded-xl bg-gold-400 text-charcoal-900 transition-transform group-hover:scale-110">
                  <Icon className="size-6" aria-hidden />
                </span>
                <h3 className="mb-2 font-display text-lg font-extrabold text-charcoal-900">{t(`about.value.${key}Title`)}</h3>
                <p className="text-sm leading-[170%] text-charcoal-500">{t(`about.value.${key}Body`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-hero-gradient relative overflow-hidden">
        <div className="decorative-grid absolute inset-0" aria-hidden />
        <div className="container-app relative grid items-center gap-10 py-20 lg:grid-cols-2">
          <div>
            <span className="mb-3 inline-block rounded-full bg-white/10 px-4 py-1 text-sm font-bold text-gold-300">
              {t('about.philosophyKicker')}
            </span>
            <h2 className="font-display text-3xl font-extrabold leading-[120%] text-white md:text-4xl">
              {t('about.philosophyTitle')}
            </h2>
            <p className="mt-4 leading-[170%] text-white/75">{t('about.philosophyBody')}</p>
          </div>
          <img
            src="https://images.pexels.com/photos/5212340/pexels-photo-5212340.jpeg?auto=compress&cs=tinysrgb&w=900"
            alt=""
            loading="lazy"
            className="aspect-[4/3] w-full rounded-3xl border border-white/20 object-cover shadow-2xl"
          />
        </div>
      </section>

      {/* Facilities */}
      <section className="section-padding bg-gray-50">
        <div className="container-app">
          <SectionHeading kicker={t('about.facilitiesKicker')} title={t('about.facilitiesTitle')} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FACILITIES.map(({ icon: Icon, key }) => (
              <div key={key} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-card">
                <Icon className="mb-3 size-8 text-brand-600" aria-hidden />
                <h3 className="mb-1.5 font-display text-base font-extrabold text-charcoal-900">
                  {t(`about.facility.${key}Title`)}
                </h3>
                <p className="text-sm leading-[170%] text-charcoal-500">{t(`about.facility.${key}Body`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TeamSection />
      <GalleryPreviewSection />
    </>
  );
}

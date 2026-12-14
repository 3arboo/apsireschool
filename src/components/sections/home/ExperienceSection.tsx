import { ClipboardList, CreditCard, GraduationCap, UserPlus } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { SectionHeading } from '@/components/ui/Feedback';

const STEPS = [
  { icon: UserPlus, key: '1' },
  { icon: ClipboardList, key: '2' },
  { icon: CreditCard, key: '3' },
  { icon: GraduationCap, key: '4' },
];

export function ExperienceSection() {
  const { t } = useI18n();

  return (
    <section className="section-padding bg-white">
      <div className="container-app">
        <SectionHeading kicker={t('home.experienceKicker')} title={t('home.experienceTitle')} subtitle={t('home.experienceSubtitle')} />
        <ol className="relative grid gap-8 md:grid-cols-4">
          <div className="absolute top-7 hidden h-0.5 w-full bg-gradient-to-r from-brand-200 via-magenta-500/40 to-gold-300 md:block" aria-hidden />
          {STEPS.map(({ icon: Icon, key }, idx) => (
            <li key={key} className="relative flex flex-col items-center gap-4 text-center">
              <span className="relative z-10 flex size-14 items-center justify-center rounded-2xl bg-brand-gradient shadow-card">
                <Icon className="size-7 text-white" aria-hidden />
              </span>
              <span className="rounded-full bg-gold-100 px-3 py-0.5 text-xs font-black text-gold-600">
                {t('home.exp.step', { n: idx + 1 })}
              </span>
              <div>
                <h3 className="font-display text-base font-extrabold text-charcoal-900">{t(`home.exp.${key}Title`)}</h3>
                <p className="mt-1.5 text-sm leading-[160%] text-charcoal-500">{t(`home.exp.${key}Body`)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

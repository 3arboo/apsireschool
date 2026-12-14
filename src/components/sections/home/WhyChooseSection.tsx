import { BookOpenCheck, HandHeart, MapPinned, ShieldCheck, UserCheck, Wallet } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { SectionHeading } from '@/components/ui/Feedback';

const ITEMS = [
  { icon: UserCheck, key: 'why.1' },
  { icon: BookOpenCheck, key: 'why.2' },
  { icon: MapPinned, key: 'why.3' },
  { icon: ShieldCheck, key: 'why.4' },
  { icon: HandHeart, key: 'why.5' },
  { icon: Wallet, key: 'why.6' },
];

export function WhyChooseSection() {
  const { t } = useI18n();

  return (
    <section className="section-padding bg-charcoal-900 text-white">
      <div className="container-app">
        <SectionHeading light kicker={t('home.whyKicker')} title={t('home.whyTitle')} subtitle={t('home.whySubtitle')} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map(({ icon: Icon, key }) => (
            <div
              key={key}
              className="group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition-all duration-300 hover:border-gold-400/50 hover:bg-white/10"
            >
              <span className="mb-4 flex size-12 items-center justify-center rounded-xl bg-brand-gradient transition-transform duration-300 group-hover:scale-110">
                <Icon className="size-6 text-white" aria-hidden />
              </span>
              <h3 className="mb-2 font-display text-lg font-extrabold">{t(`home.${key}Title`)}</h3>
              <p className="text-sm leading-[170%] text-white/65">{t(`home.${key}Body`)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

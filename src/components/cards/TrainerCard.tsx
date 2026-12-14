import { Award, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Trainer } from '@/types';
import { useI18n } from '@/i18n/I18nProvider';
import { ROUTES } from '@/utils/constants';

export function TrainerCard({ trainer }: { trainer: Trainer }) {
  const { t, tx } = useI18n();

  return (
    <Link
      to={ROUTES.trainer(trainer.slug)}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover focus-visible:ring-2 focus-visible:ring-brand-500"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={trainer.photo}
          alt={tx(trainer.name)}
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal-900/85 via-charcoal-900/30 to-transparent p-4 pt-12">
          <h3 className="font-display text-lg font-extrabold text-white">{tx(trainer.name)}</h3>
          <p className="text-sm font-semibold text-gold-300">{tx(trainer.role)}</p>
        </div>
        {trainer.isSample && (
          <span className="absolute top-3 rounded-full bg-charcoal-900/70 px-2.5 py-0.5 text-xs font-bold text-white ltr:right-3 rtl:left-3">
            {t('common.sampleContent')}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="line-clamp-2 flex-1 text-sm leading-relaxed text-charcoal-500">{tx(trainer.bio)}</p>
        <div className="flex items-center justify-between border-t border-gray-100 pt-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-700">
            <Award className="size-4 text-gold-500" aria-hidden />
            {trainer.experienceYears} {t('team.experience')}
          </span>
          <span className="inline-flex items-center gap-1 text-sm font-bold text-brand-700">
            {t('course.profile')}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" aria-hidden />
          </span>
        </div>
      </div>
    </Link>
  );
}

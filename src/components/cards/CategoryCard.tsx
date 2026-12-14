import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Category } from '@/types';
import { useI18n } from '@/i18n/I18nProvider';
import { ROUTES } from '@/utils/constants';
import * as Lucide from 'lucide-react';

export function CategoryCard({ category }: { category: Category }) {
  const { t, tx } = useI18n();
  const Icon = (Lucide as unknown as Record<string, Lucide.LucideIcon>)[category.icon] ?? Lucide.Sparkles;

  return (
    <Link
      to={`${ROUTES.programs}?category=${category.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover focus-visible:ring-2 focus-visible:ring-brand-500"
    >
      <div className="relative h-36 overflow-hidden">
        <img
          src={category.image}
          alt=""
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-900/70 to-transparent" />
        <span className="absolute bottom-3 flex size-11 items-center justify-center rounded-xl bg-gold-400 text-charcoal-900 shadow-gold ltr:left-3 rtl:right-3">
          <Icon className="size-6" aria-hidden />
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="font-display text-lg font-extrabold text-charcoal-900 transition-colors group-hover:text-brand-700">
          {tx(category.name)}
        </h3>
        <p className="line-clamp-3 flex-1 text-sm leading-relaxed text-charcoal-500">{tx(category.description)}</p>
        <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700">
          {t('common.explorePrograms')}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

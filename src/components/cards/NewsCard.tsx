import { CalendarDays, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { NewsArticle } from '@/types';
import { useI18n } from '@/i18n/I18nProvider';
import { ROUTES } from '@/utils/constants';

export function NewsCard({ article }: { article: NewsArticle }) {
  const { t, tx, formatDate } = useI18n();

  return (
    <Link
      to={ROUTES.article(article.slug)}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover focus-visible:ring-2 focus-visible:ring-brand-500"
    >
      <div className="relative h-44 overflow-hidden">
        <img
          src={article.image}
          alt=""
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 rounded-full bg-brand-700 px-3 py-1 text-xs font-bold text-white ltr:left-3 rtl:right-3">
          {tx(article.tag)}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-charcoal-500">
          <CalendarDays className="size-3.5 text-brand-500" aria-hidden />
          {t('news.publishedOn')} {formatDate(article.publishedAt)}
        </p>
        <h3 className="font-display text-lg font-extrabold leading-snug text-charcoal-900 transition-colors group-hover:text-brand-700">
          {tx(article.title)}
        </h3>
        <p className="line-clamp-3 flex-1 text-sm leading-relaxed text-charcoal-500">{tx(article.excerpt)}</p>
        <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700">
          {t('news.readArticle')}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

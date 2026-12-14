import { Link, useParams } from 'react-router-dom';
import { CalendarDays, ChevronLeft } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { newsService } from '@/services/api';
import { useService } from '@/hooks/useService';
import { Spinner, ErrorState, DemoBadge } from '@/components/ui/Feedback';
import { LinkButton } from '@/components/ui/Button';
import { ROUTES } from '@/utils/constants';
import { NewsCard } from '@/components/cards/NewsCard';

export default function NewsArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const { t, tx, txList, formatDate } = useI18n();
  const { data: article, loading, error, refetch } = useService(() => newsService.getBySlug(slug ?? ''), [slug]);
  const { data: all } = useService(() => newsService.getAll(), []);

  if (loading) return <Spinner />;
  if (error) return <div className="container-app section-padding"><ErrorState onRetry={refetch} /></div>;
  if (!article) {
    return (
      <div className="container-app section-padding text-center">
        <h1 className="mb-4 font-display text-2xl font-extrabold text-charcoal-900">{t('notFound.title')}</h1>
        <LinkButton to={ROUTES.news}>{t('news.backToNews')}</LinkButton>
      </div>
    );
  }

  const others = all?.results.filter((a) => a.id !== article.id).slice(0, 3) ?? [];

  return (
    <>
      <section className="bg-hero-gradient relative overflow-hidden">
        <div className="decorative-grid absolute inset-0" aria-hidden />
        <div className="container-app relative max-w-3xl py-14 text-center md:py-20">
          <span className="mb-4 inline-block rounded-full bg-white/10 px-4 py-1 text-sm font-bold text-gold-300 backdrop-blur">
            {tx(article.tag)}
          </span>
          <h1 className="font-display text-3xl font-black leading-[125%] text-white text-balance md:text-4xl">
            {tx(article.title)}
          </h1>
          <p className="mt-4 inline-flex items-center gap-2 text-sm text-white/65">
            <CalendarDays className="size-4" aria-hidden />
            {t('news.publishedOn')} {formatDate(article.publishedAt)}
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-app max-w-3xl">
          <img
            src={article.image}
            alt=""
            className="aspect-[16/8] w-full rounded-3xl object-cover shadow-card"
          />

          <div className="mt-8 space-y-5">
            {txList(article.body).map((paragraph, i) => (
              <p key={i} className="text-base leading-[190%] text-charcoal-600 md:text-lg">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-between rounded-2xl border border-gray-100 bg-gray-50 p-4">
            <Link
              to={ROUTES.news}
              className="inline-flex items-center gap-1.5 font-bold text-brand-700 transition hover:text-brand-600"
            >
              <ChevronLeft className="size-4 rtl:rotate-180" aria-hidden />
              {t('news.backToNews')}
            </Link>
            <DemoBadge label={t('common.sampleContent')} />
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="section-padding bg-gray-50">
          <div className="container-app">
            <h2 className="mb-8 font-display text-2xl font-extrabold text-charcoal-900 md:text-3xl">{t('news.related')}</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((a) => (
                <NewsCard key={a.id} article={a} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

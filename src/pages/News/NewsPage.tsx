import { useI18n } from '@/i18n/I18nProvider';
import { PageHero } from '@/components/sections/PageHero';
import { newsService } from '@/services/api';
import { useService } from '@/hooks/useService';
import { NewsCard } from '@/components/cards/NewsCard';
import { SkeletonGrid, ErrorState, EmptyState, DemoBadge } from '@/components/ui/Feedback';

export default function NewsPage() {
  const { t } = useI18n();
  const { data, loading, error, refetch } = useService(() => newsService.getAll(), []);

  return (
    <>
      <PageHero title={t('news.title')} subtitle={t('news.subtitle')} />
      <section className="section-padding bg-gray-50">
        <div className="container-app">
          <p className="mb-8 text-center">
            <DemoBadge label={t('common.sampleContent')} />
          </p>
          {loading ? (
            <SkeletonGrid count={4} />
          ) : error ? (
            <ErrorState onRetry={refetch} />
          ) : !data?.results.length ? (
            <EmptyState />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {data.results.map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

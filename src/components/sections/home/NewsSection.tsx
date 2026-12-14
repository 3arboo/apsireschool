import { useI18n } from '@/i18n/I18nProvider';
import { newsService } from '@/services/api';
import { useService } from '@/hooks/useService';
import { SectionHeading, SkeletonGrid, ErrorState, EmptyState } from '@/components/ui/Feedback';
import { NewsCard } from '@/components/cards/NewsCard';
import { LinkButton } from '@/components/ui/Button';
import { ROUTES } from '@/utils/constants';
import { ArrowRight } from 'lucide-react';

export function NewsSection() {
  const { t } = useI18n();
  const { data, loading, error, refetch } = useService(() => newsService.getLatest(3), []);

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-app">
        <SectionHeading kicker={t('home.newsKicker')} title={t('home.newsTitle')} subtitle={t('home.newsSubtitle')} />
        {loading ? (
          <SkeletonGrid count={3} />
        ) : error ? (
          <ErrorState onRetry={refetch} />
        ) : !data?.length ? (
          <EmptyState />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        )}
        <div className="mt-10 text-center">
          <LinkButton to={ROUTES.news} variant="outline" icon={<ArrowRight className="size-5 rtl:rotate-180" aria-hidden />}>
            {t('common.viewAll')}
          </LinkButton>
        </div>
      </div>
    </section>
  );
}

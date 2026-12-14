import { useI18n } from '@/i18n/I18nProvider';
import { categoriesService } from '@/services/api';
import { useService } from '@/hooks/useService';
import { SectionHeading, SkeletonGrid, ErrorState, EmptyState } from '@/components/ui/Feedback';
import { CategoryCard } from '@/components/cards/CategoryCard';

export function CategoriesSection() {
  const { t } = useI18n();
  const { data, loading, error, refetch } = useService(() => categoriesService.getAll(), []);

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-app">
        <SectionHeading kicker={t('home.categoriesKicker')} title={t('home.categoriesTitle')} subtitle={t('home.categoriesSubtitle')} />
        {loading ? (
          <SkeletonGrid count={5} />
        ) : error ? (
          <ErrorState onRetry={refetch} />
        ) : !data?.length ? (
          <EmptyState />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {data.map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

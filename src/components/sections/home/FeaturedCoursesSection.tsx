import { useI18n } from '@/i18n/I18nProvider';
import { coursesService } from '@/services/api';
import { useService } from '@/hooks/useService';
import { SectionHeading, SkeletonGrid, ErrorState, EmptyState } from '@/components/ui/Feedback';
import { CourseCard } from '@/components/cards/CourseCard';
import { LinkButton } from '@/components/ui/Button';
import { ROUTES } from '@/utils/constants';
import { ArrowRight } from 'lucide-react';

export function FeaturedCoursesSection() {
  const { t } = useI18n();
  const { data, loading, error, refetch } = useService(() => coursesService.getFeatured(6), []);

  return (
    <section className="section-padding bg-white">
      <div className="container-app">
        <SectionHeading kicker={t('home.featuredKicker')} title={t('home.featuredTitle')} subtitle={t('home.featuredSubtitle')} />
        {loading ? (
          <SkeletonGrid count={6} />
        ) : error ? (
          <ErrorState onRetry={refetch} />
        ) : !data?.length ? (
          <EmptyState />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
        <div className="mt-10 text-center">
          <LinkButton to={ROUTES.programs} variant="outline" icon={<ArrowRight className="size-5 rtl:rotate-180" aria-hidden />}>
            {t('common.viewAll')}
          </LinkButton>
        </div>
      </div>
    </section>
  );
}

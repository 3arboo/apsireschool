import { useI18n } from '@/i18n/I18nProvider';
import { testimonialsService } from '@/services/api';
import { useService } from '@/hooks/useService';
import { SectionHeading, SkeletonGrid, ErrorState, DemoBadge } from '@/components/ui/Feedback';
import { TestimonialCard } from '@/components/cards/TestimonialCard';

export function TestimonialsSection() {
  const { t } = useI18n();
  const { data, loading, error, refetch } = useService(() => testimonialsService.getAll(), []);

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-app">
        <SectionHeading kicker={t('home.testimonialsKicker')} title={t('home.testimonialsTitle')} />
        {loading ? (
          <SkeletonGrid count={4} />
        ) : error ? (
          <ErrorState onRetry={refetch} />
        ) : (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {data?.map((item) => (
                <TestimonialCard key={item.id} testimonial={item} />
              ))}
            </div>
            <p className="mt-6 text-center text-xs text-charcoal-400">
              <DemoBadge label={t('home.testimonialsDemoNote')} />
            </p>
          </>
        )}
      </div>
    </section>
  );
}

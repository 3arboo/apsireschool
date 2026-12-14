import { useI18n } from '@/i18n/I18nProvider';
import { PageHero } from '@/components/sections/PageHero';
import { TrainerCard } from '@/components/cards/TrainerCard';
import { SkeletonGrid, ErrorState, DemoBadge } from '@/components/ui/Feedback';
import { trainersService } from '@/services/api';
import { useService } from '@/hooks/useService';

export default function TeamPage() {
  const { t } = useI18n();
  const { data, loading, error, refetch } = useService(() => trainersService.getAll(), []);

  return (
    <>
      <PageHero title={t('team.title')} subtitle={t('team.subtitle')} />
      <section className="section-padding bg-gray-50">
        <div className="container-app">
          <p className="mb-8 text-center">
            <DemoBadge label={t('team.sampleNote')} />
          </p>
          {loading ? (
            <SkeletonGrid count={6} />
          ) : error ? (
            <ErrorState onRetry={refetch} />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {data?.results.map((trainer) => (
                <TrainerCard key={trainer.id} trainer={trainer} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

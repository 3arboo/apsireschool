import { useI18n } from '@/i18n/I18nProvider';
import { trainersService } from '@/services/api';
import { useService } from '@/hooks/useService';
import { SectionHeading, SkeletonGrid, ErrorState } from '@/components/ui/Feedback';
import { TrainerCard } from '@/components/cards/TrainerCard';
import { LinkButton } from '@/components/ui/Button';
import { ROUTES } from '@/utils/constants';
import { ArrowRight } from 'lucide-react';

export function TeamSection() {
  const { t } = useI18n();
  const { data, loading, error, refetch } = useService(() => trainersService.getAll(), []);

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-app">
        <SectionHeading kicker={t('home.teamKicker')} title={t('home.teamTitle')} subtitle={t('home.teamSubtitle')} />
        {loading ? (
          <SkeletonGrid count={3} />
        ) : error ? (
          <ErrorState onRetry={refetch} />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data?.results.slice(0, 3).map((trainer) => (
              <TrainerCard key={trainer.id} trainer={trainer} />
            ))}
          </div>
        )}
        <div className="mt-10 text-center">
          <LinkButton to={ROUTES.team} variant="outline" icon={<ArrowRight className="size-5 rtl:rotate-180" aria-hidden />}>
            {t('common.viewAll')}
          </LinkButton>
        </div>
      </div>
    </section>
  );
}

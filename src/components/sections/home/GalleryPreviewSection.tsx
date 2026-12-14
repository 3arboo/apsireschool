import { useI18n } from '@/i18n/I18nProvider';
import { galleryService } from '@/services/api';
import { useService } from '@/hooks/useService';
import { SectionHeading, SkeletonGrid, ErrorState } from '@/components/ui/Feedback';
import { LinkButton } from '@/components/ui/Button';
import { ROUTES } from '@/utils/constants';
import { ArrowRight } from 'lucide-react';

export function GalleryPreviewSection() {
  const { t } = useI18n();
  const { data, loading, error, refetch } = useService(() => galleryService.getAll(), []);

  return (
    <section className="section-padding bg-white">
      <div className="container-app">
        <SectionHeading kicker={t('home.galleryKicker')} title={t('home.galleryTitle')} subtitle={t('home.gallerySubtitle')} />
        {loading ? (
          <SkeletonGrid count={6} />
        ) : error ? (
          <ErrorState onRetry={refetch} />
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:gap-4 lg:grid-cols-6">
            {data?.slice(0, 6).map((item, i) => (
              <div
                key={item.id}
                className={`group overflow-hidden rounded-2xl shadow-card ${i === 0 || i === 5 ? 'row-span-2 aspect-[3/4]' : 'aspect-square'}`}
              >
                <img
                  src={item.image}
                  alt={t('gallery.title')}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        )}
        <div className="mt-10 text-center">
          <LinkButton to={ROUTES.gallery} variant="outline" icon={<ArrowRight className="size-5 rtl:rotate-180" aria-hidden />}>
            {t('common.viewAll')}
          </LinkButton>
        </div>
      </div>
    </section>
  );
}

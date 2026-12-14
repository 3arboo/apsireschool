import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useI18n } from '@/i18n/I18nProvider';
import { PageHero } from '@/components/sections/PageHero';
import { galleryService } from '@/services/api';
import { useService } from '@/hooks/useService';
import { ErrorState, EmptyState, SkeletonGrid } from '@/components/ui/Feedback';
import type { GalleryCategoryKey } from '@/types';
import { cn } from '@/utils/cn';

const CATEGORIES: (GalleryCategoryKey | 'all')[] = [
  'all',
  'classrooms',
  'teachers',
  'students',
  'workshops',
  'events',
  'activities',
];

export default function GalleryPage() {
  const { t, tx } = useI18n();
  const [category, setCategory] = useState<GalleryCategoryKey | 'all'>('all');
  const [lightbox, setLightbox] = useState<number | null>(null);
  const { data, loading, error, refetch } = useService(() => galleryService.getAll(), []);

  const items = useMemo(
    () => (data ?? []).filter((g) => category === 'all' || g.category === category),
    [data, category]
  );

  const open = lightbox !== null ? items[lightbox] : null;

  function move(step: 1 | -1) {
    setLightbox((cur) => (cur === null ? cur : (cur + step + items.length) % items.length));
  }

  return (
    <>
      <PageHero title={t('gallery.title')} subtitle={t('gallery.subtitle')} />

      <section className="section-padding bg-gray-50">
        <div className="container-app">
          <p className="mb-6 flex items-center justify-center gap-2 text-sm font-semibold text-charcoal-500">
            <Expand className="size-4" aria-hidden />
            {t('gallery.lightboxHint')} — {items.length} {t('gallery.imagesCount')}
          </p>

          <div className="mb-8 flex flex-wrap justify-center gap-2" role="group" aria-label={t('gallery.title')}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setCategory(cat);
                  setLightbox(null);
                }}
                aria-pressed={category === cat}
                className={cn(
                  'rounded-full border px-4 py-2 text-sm font-bold transition-all',
                  category === cat
                    ? 'border-brand-700 bg-brand-700 text-white shadow-card'
                    : 'border-gray-200 bg-white text-charcoal-600 hover:border-brand-300 hover:text-brand-700'
                )}
              >
                {cat === 'all' ? t('common.all') : t(`gallery.categories.${cat}`)}
              </button>
            ))}
          </div>

          {loading ? (
            <SkeletonGrid count={8} />
          ) : error ? (
            <ErrorState onRetry={refetch} />
          ) : items.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="columns-2 gap-3 sm:columns-3 lg:columns-4 [&>*]:mb-3">
              {items.map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => setLightbox(i)}
                  className="group relative block w-full overflow-hidden rounded-2xl shadow-card focus-visible:ring-2 focus-visible:ring-brand-500"
                  aria-label={tx(item.title)}
                >
                  <img
                    src={item.image}
                    alt={tx(item.title)}
                    loading="lazy"
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 flex items-end bg-gradient-to-t from-charcoal-900/70 via-transparent to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100">
                    <span className="text-sm font-bold text-white">{tx(item.title)}</span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-charcoal-900/95 p-4"
            role="dialog"
            aria-modal="true"
            aria-label={tx(open.title)}
            onClick={() => setLightbox(null)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setLightbox(null);
              if (e.key === 'ArrowRight') move(1);
              if (e.key === 'ArrowLeft') move(-1);
            }}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-4 rounded-full bg-white/10 p-2.5 text-white transition hover:bg-white/20 ltr:right-4 rtl:left-4"
              aria-label={t('common.close')}
              autoFocus
            >
              <X className="size-6" aria-hidden />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                move(-1);
              }}
              className="absolute rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 ltr:left-4 rtl:right-4"
              aria-label={t('common.previous')}
            >
              <ChevronLeft className="size-7 rtl:rotate-180" aria-hidden />
            </button>
            <figure className="max-h-[85vh] max-w-4xl" onClick={(e) => e.stopPropagation()}>
              <motion.img
                key={open.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                src={open.image}
                alt={tx(open.title)}
                className="max-h-[75vh] w-full rounded-2xl object-contain"
              />
              <figcaption className="mt-3 text-center text-sm font-bold text-white">{tx(open.title)}</figcaption>
            </figure>
            <button
              onClick={(e) => {
                e.stopPropagation();
                move(1);
              }}
              className="absolute rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 ltr:right-4 rtl:left-4"
              aria-label={t('common.next')}
            >
              <ChevronRight className="size-7 rtl:rotate-180" aria-hidden />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

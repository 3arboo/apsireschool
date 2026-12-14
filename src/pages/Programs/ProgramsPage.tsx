import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, SearchX, Search } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { PageHero } from '@/components/sections/PageHero';
import { categoriesService, coursesService } from '@/services/api';
import { useService } from '@/hooks/useService';
import { CourseCard } from '@/components/cards/CourseCard';
import { SkeletonGrid, ErrorState, EmptyState } from '@/components/ui/Feedback';
import { Button } from '@/components/ui/Button';
import type { Course as CourseType, Paginated } from '@/types';
import { cn } from '@/utils/cn';

const PAGE_SIZE = 6;

export default function ProgramsPage() {
  const { t, tx } = useI18n();
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [visible, setVisible] = useState(PAGE_SIZE);

  const { data: categories } = useService(() => categoriesService.getAll(), []);

  const activeCategory = searchParams.get('category') ?? '';

  const { data, loading, error, refetch } = useService<Paginated<CourseType>>(
    () =>
      coursesService.getAll({
        search,
        categoryId: categories?.find((c) => c.slug === activeCategory)?.id,
      }),
    [search, activeCategory, categories]
  );

  const courses = useMemo(() => data?.results ?? [], [data]);
  const visibleCourses = courses.slice(0, visible);

  function selectCategory(slug: string) {
    setVisible(PAGE_SIZE);
    if (slug) setSearchParams({ category: slug });
    else setSearchParams({});
  }

  const categoryChips = [
    { slug: '', name: t('common.all') },
    ...(categories ?? []).map((c) => ({ slug: c.slug, name: tx(c.name) })),
  ];

  return (
    <>
      <PageHero title={t('programs.title')} subtitle={t('programs.subtitle')} />

      <section className="section-padding bg-gray-50">
        <div className="container-app">
          {/* Search + filters */}
          <div className="mb-8 space-y-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-card sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 size-5 -translate-y-1/2 text-gray-400 ltr:left-3.5 rtl:right-3.5" aria-hidden />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setVisible(PAGE_SIZE);
                  }}
                  placeholder={t('common.searchPlaceholder')}
                  aria-label={t('common.search')}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pe-4 ps-11 text-charcoal-900 outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-200"
                />
              </div>
              <span className="inline-flex items-center gap-2 rounded-xl bg-brand-50 px-4 py-3 text-sm font-bold text-brand-700">
                <Filter className="size-4" aria-hidden />
                {courses.length} {t('common.resultsCount')}
              </span>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label={t('programs.categories')}>
              {categoryChips.map((chip) => (
                <button
                  key={chip.slug}
                  onClick={() => selectCategory(chip.slug)}
                  aria-pressed={activeCategory === chip.slug}
                  className={cn(
                    'rounded-full border px-4 py-2 text-sm font-bold transition-all',
                    activeCategory === chip.slug
                      ? 'border-brand-700 bg-brand-700 text-white shadow-card'
                      : 'border-gray-200 bg-white text-charcoal-600 hover:border-brand-300 hover:text-brand-700'
                  )}
                >
                  {chip.name}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <SkeletonGrid count={PAGE_SIZE} />
          ) : error ? (
            <ErrorState onRetry={refetch} />
          ) : courses.length === 0 ? (
            <EmptyState message={t('common.noResults')} icon={<SearchX className="size-10 text-gray-400" aria-hidden />} />
          ) : (
            <>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {visibleCourses.map((course: CourseType) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>

              {visible < courses.length && (
                <div className="mt-10 text-center">
                  <Button variant="outline" size="lg" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                    {t('common.showMore')} ({courses.length - visible})
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}

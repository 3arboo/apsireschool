import { Link, useParams } from 'react-router-dom';
import {
  Award,
  Calendar,
  ChevronLeft,
  Clock,
  GraduationCap,
  Layers,
  ListChecks,
  Target,
  Users,
  Wallet,
} from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { coursesService, trainersService } from '@/services/api';
import { useService } from '@/hooks/useService';
import { Spinner, ErrorState, DemoBadge } from '@/components/ui/Feedback';
import { LinkButton } from '@/components/ui/Button';
import { ROUTES } from '@/utils/constants';
import { CourseCard } from '@/components/cards/CourseCard';
import { cn } from '@/utils/cn';

const statusStyles: Record<string, string> = {
  open: 'bg-green-100 text-green-700',
  'coming-soon': 'bg-gold-100 text-gold-600',
  closed: 'bg-gray-100 text-gray-500',
};

export default function CourseDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { t, tx, txList } = useI18n();

  const { data: course, loading, error, refetch } = useService(() => coursesService.getBySlug(slug ?? ''), [slug]);
  const { data: trainer } = useService(() => trainersService.getById(course?.trainerId ?? ''), [course?.trainerId]);
  const { data: related } = useService(
    () => (course ? coursesService.getRelated(course) : Promise.resolve([])),
    [course]
  );

  if (loading) return <Spinner />;
  if (error) return <div className="container-app section-padding"><ErrorState onRetry={refetch} /></div>;
  if (!course) {
    return (
      <div className="container-app section-padding text-center">
        <h1 className="mb-4 font-display text-2xl font-extrabold text-charcoal-900">{t('notFound.title')}</h1>
        <LinkButton to={ROUTES.programs}>{t('common.backTo') === 'Back to' ? 'Programs' : t('nav.programs')}</LinkButton>
      </div>
    );
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-hero-gradient relative overflow-hidden">
        <div className="decorative-grid absolute inset-0" aria-hidden />
        <div className="container-app relative grid items-center gap-10 py-14 md:py-20 lg:grid-cols-2">
          <div>
            <nav className="mb-4 flex items-center gap-1.5 text-sm text-white/60" aria-label="Breadcrumb">
              <Link to={ROUTES.programs} className="transition hover:text-gold-300">
                {t('nav.programs')}
              </Link>
              <ChevronLeft className="size-4 rtl:rotate-180" aria-hidden />
              <span className="text-white/90">{tx(course.title)}</span>
            </nav>
            <h1 className="font-display text-3xl font-black leading-[125%] text-white text-balance md:text-4xl">
              {tx(course.title)}
            </h1>
            <p className="mt-4 leading-[170%] text-white/75">{tx(course.summary)}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className={cn('rounded-full px-4 py-1.5 text-sm font-bold', statusStyles[course.status])}>
                {t(`programs.status.${course.status}`)}
              </span>
              <span className="rounded-full bg-white/10 px-4 py-1.5 text-sm font-bold text-white backdrop-blur">
                {t(`programs.level.${course.level}`)}
              </span>
            </div>
            <LinkButton
              to={`${ROUTES.register}?course=${course.slug}`}
              variant="gold"
              size="lg"
              className="mt-8"
              icon={<GraduationCap className="size-5" aria-hidden />}
            >
              {t('course.register')}
            </LinkButton>
          </div>
          <img
            src={course.image}
            alt={tx(course.title)}
            className="aspect-[4/3] w-full rounded-3xl border border-white/20 object-cover shadow-2xl"
          />
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-app grid gap-10 lg:grid-cols-3">
          <div className="space-y-10 lg:col-span-2">
            <div>
              <h2 className="mb-3 font-display text-2xl font-extrabold text-charcoal-900">{t('common.details')}</h2>
              <p className="leading-[180%] text-charcoal-600">{tx(course.description)}</p>
            </div>

            <div>
              <h2 className="mb-4 flex items-center gap-2 font-display text-2xl font-extrabold text-charcoal-900">
                <Target className="size-6 text-brand-600" aria-hidden />
                {t('course.objectives')}
              </h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {txList(course.objectives).map((obj, i) => (
                  <li key={i} className="flex items-start gap-2.5 rounded-xl border border-gray-100 bg-gray-50 p-4 text-sm font-semibold text-charcoal-700">
                    <ListChecks className="mt-0.5 size-4 shrink-0 text-gold-500" aria-hidden />
                    {obj}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="mb-4 flex items-center gap-2 font-display text-2xl font-extrabold text-charcoal-900">
                <Layers className="size-6 text-brand-600" aria-hidden />
                {t('course.modules')}
              </h2>
              <ol className="space-y-3">
                {txList(course.modules).map((mod, i) => (
                  <li key={i} className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-card">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-gradient font-display text-sm font-black text-white">
                      {i + 1}
                    </span>
                    <span className="font-semibold text-charcoal-700">{mod}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl border border-brand-100 bg-brand-50 p-6">
              <h2 className="mb-2 flex items-center gap-2 font-display text-xl font-extrabold text-charcoal-900">
                <Users className="size-5 text-brand-600" aria-hidden />
                {t('course.audience')}
              </h2>
              <p className="leading-[170%] text-charcoal-600">{tx(course.audience)}</p>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-4 self-start lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-card">
              <div className="bg-brand-gradient p-5">
                <h2 className="font-display text-lg font-extrabold text-white">{t('common.details')}</h2>
              </div>
              <dl className="divide-y divide-gray-50 text-sm">
                {[
                  { icon: Clock, label: t('course.duration'), value: `${course.durationWeeks} ${t('programs.weeks')}` },
                  { icon: Calendar, label: t('course.schedule'), value: tx(course.schedule) },
                  { icon: Award, label: t('course.certificate'), value: tx(course.certificate) },
                  { icon: Users, label: t('programs.format'), value: course.formats.map((f) => t(`programs.format.${f}`)).join(' / ') },
                  { icon: Wallet, label: t('course.price'), value: tx(course.priceNote) },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3 p-4">
                    <Icon className="mt-0.5 size-4 shrink-0 text-gold-500" aria-hidden />
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wide text-charcoal-400">{label}</dt>
                      <dd className="mt-0.5 font-semibold text-charcoal-800">{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
              <div className="p-4">
                <LinkButton to={`${ROUTES.register}?course=${course.slug}`} className="w-full">
                  {t('course.register')}
                </LinkButton>
              </div>
            </div>

            {/* Trainer */}
            {trainer && (
              <Link
                to={ROUTES.trainer(trainer.slug)}
                className="group flex items-center gap-4 rounded-3xl border border-gray-100 bg-white p-5 shadow-card transition hover:shadow-card-hover"
              >
                <img src={trainer.photo} alt="" className="size-16 rounded-2xl object-cover" loading="lazy" />
                <div className="flex-1">
                  <p className="text-xs font-bold uppercase tracking-wide text-charcoal-400">{t('course.trainer')}</p>
                  <p className="font-display font-extrabold text-charcoal-900 group-hover:text-brand-700">{tx(trainer.name)}</p>
                  <p className="text-sm text-charcoal-500">{tx(trainer.role)}</p>
                </div>
                <ChevronLeft className="size-5 text-charcoal-400 rtl:rotate-180" aria-hidden />
              </Link>
            )}

            <p className="text-center">
              <DemoBadge label={t('course.sampleNote')} />
            </p>
          </aside>
        </div>
      </section>

      {/* Related */}
      {related && related.length > 0 && (
        <section className="section-padding bg-gray-50">
          <div className="container-app">
            <h2 className="mb-8 font-display text-2xl font-extrabold text-charcoal-900 md:text-3xl">{t('course.related')}</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((c) => (
                <CourseCard key={c.id} course={c} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

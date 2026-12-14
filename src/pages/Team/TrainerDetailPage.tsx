import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Award, Mail } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { trainersService, coursesService } from '@/services/api';
import { useService } from '@/hooks/useService';
import { Spinner, ErrorState, DemoBadge } from '@/components/ui/Feedback';
import { LinkButton } from '@/components/ui/Button';
import { ROUTES, SITE } from '@/utils/constants';
import { CourseCard } from '@/components/cards/CourseCard';
import type { Course } from '@/types';

export default function TrainerDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { t, tx, txList } = useI18n();
  const { data: trainer, loading, error, refetch } = useService(() => trainersService.getBySlug(slug ?? ''), [slug]);
  const { data: courses } = useService(() => coursesService.getAll(), []);

  useEffect(() => {
    if (trainer === null && !loading) document.title = `${t('notFound.title')} | ASPIRE SCHOOL`;
  }, [trainer, loading, t]);

  if (loading) return <Spinner />;
  if (error) return <div className="container-app section-padding"><ErrorState onRetry={refetch} /></div>;
  if (!trainer) {
    return (
      <div className="container-app section-padding text-center">
        <h1 className="mb-4 font-display text-2xl font-extrabold text-charcoal-900">{t('notFound.title')}</h1>
        <LinkButton to={ROUTES.team}>{t('team.backToTeam')}</LinkButton>
      </div>
    );
  }

  const trainerCourses = (courses?.results as Course[] | undefined)?.filter((c) => c.trainerId === trainer.id) ?? [];

  return (
    <>
      <section className="bg-hero-gradient relative overflow-hidden">
        <div className="decorative-grid absolute inset-0" aria-hidden />
        <div className="container-app relative flex flex-col items-center gap-8 py-14 md:flex-row md:items-start md:py-20">
          <img
            src={trainer.photo}
            alt={tx(trainer.name)}
            className="size-40 rounded-3xl border-4 border-white/30 object-cover shadow-2xl md:size-52"
          />
          <div className="text-center md:text-start">
            <h1 className="font-display text-3xl font-black text-white md:text-4xl">{tx(trainer.name)}</h1>
            <p className="mt-1 text-lg font-bold text-gold-300">{tx(trainer.role)}</p>
            <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-bold text-white backdrop-blur">
              <Award className="size-4 text-gold-400" aria-hidden />
              {trainer.experienceYears} {t('team.experience')}
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-app grid gap-10 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <div>
              <h2 className="mb-3 font-display text-xl font-extrabold text-charcoal-900">{t('course.profile')}</h2>
              <p className="leading-[170%] text-charcoal-600">{tx(trainer.bio)}</p>
            </div>

            <div>
              <h2 className="mb-3 font-display text-xl font-extrabold text-charcoal-900">{t('team.specializations')}</h2>
              <ul className="flex flex-wrap gap-2">
                {txList(trainer.specializations).map((spec) => (
                  <li
                    key={spec}
                    className="rounded-full border border-brand-100 bg-brand-50 px-4 py-1.5 text-sm font-bold text-brand-700"
                  >
                    {spec}
                  </li>
                ))}
              </ul>
            </div>

            {trainerCourses.length > 0 && (
              <div>
                <h2 className="mb-4 font-display text-xl font-extrabold text-charcoal-900">{t('team.courses')}</h2>
                <div className="grid gap-6 sm:grid-cols-2">
                  {trainerCourses.map((course) => (
                    <CourseCard key={course.id} course={course} />
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="space-y-4 self-start rounded-3xl border border-gray-100 bg-gray-50 p-6">
            <p className="text-center">
              <DemoBadge label={t('team.sampleNote')} />
            </p>
            <a
              href={`tel:${SITE.phoneInternational}`}
              className="flex items-center justify-center gap-2 rounded-xl bg-brand-700 px-5 py-3 font-bold text-white transition hover:bg-brand-600"
            >
              <Mail className="size-4" aria-hidden />
              {t('common.contact')}
            </a>
            <Link
              to={ROUTES.team}
              className="flex items-center justify-center gap-2 rounded-xl border-2 border-brand-700 px-5 py-3 font-bold text-brand-700 transition hover:bg-brand-700 hover:text-white"
            >
              <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden />
              {t('team.backToTeam')}
            </Link>
          </aside>
        </div>
      </section>
    </>
  );
}

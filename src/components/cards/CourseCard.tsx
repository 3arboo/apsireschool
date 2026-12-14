import { BookOpen, Calendar, Clock, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Course } from '@/types';
import { useI18n } from '@/i18n/I18nProvider';
import { ROUTES } from '@/utils/constants';
import { cn } from '@/utils/cn';

const statusStyles: Record<Course['status'], string> = {
  open: 'bg-green-100 text-green-700',
  'coming-soon': 'bg-gold-100 text-gold-600',
  closed: 'bg-gray-100 text-gray-500',
};

export function CourseCard({ course }: { course: Course }) {
  const { t, tx } = useI18n();

  return (
    <Link
      to={ROUTES.course(course.slug)}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover focus-visible:ring-2 focus-visible:ring-brand-500"
    >
      <div className="relative h-44 overflow-hidden">
        <img
          src={course.image}
          alt={tx(course.title)}
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span
          className={cn(
            'absolute top-3 rounded-full px-3 py-1 text-xs font-bold shadow-sm ltr:left-3 rtl:right-3',
            statusStyles[course.status]
          )}
        >
          {t(`programs.status.${course.status}`)}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="font-display text-lg font-extrabold leading-snug text-charcoal-900 transition-colors group-hover:text-brand-700">
          {tx(course.title)}
        </h3>
        <p className="line-clamp-2 flex-1 text-sm leading-relaxed text-charcoal-500">{tx(course.summary)}</p>

        <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-semibold text-charcoal-500">
          <span className="inline-flex items-center gap-1">
            <Calendar className="size-3.5 text-brand-500" aria-hidden />
            {course.durationWeeks} {t('programs.weeks')}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3.5 text-brand-500" aria-hidden />
            {course.sessionsPerWeek} {t('programs.sessionsPerWeek')}
          </span>
          <span className="inline-flex items-center gap-1">
            <Users className="size-3.5 text-brand-500" aria-hidden />
            {t(`programs.level.${course.level}`)}
          </span>
        </div>

        <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700">
          <BookOpen className="size-4" aria-hidden />
          {t('common.details')}
          <span className="transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5">
            ←
          </span>
        </span>
      </div>
    </Link>
  );
}

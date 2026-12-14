import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useForm, FormProvider, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  Briefcase,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
} from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { PageHero } from '@/components/sections/PageHero';
import { registrationSchema, type RegistrationFormValues } from '@/utils/validation';
import { coursesService, registrationsService } from '@/services/api';
import type { Course as CourseType, Paginated } from '@/types';
import { useService } from '@/hooks/useService';
import { Spinner, ErrorState } from '@/components/ui/Feedback';
import { Button, LinkButton } from '@/components/ui/Button';
import { ROUTES } from '@/utils/constants';
import { cn } from '@/utils/cn';
import type { LearningFormat } from '@/types';

const TOTAL_STEPS = 3;
const FORMATS: LearningFormat[] = ['onsite', 'online', 'hybrid'];

/* Field primitives (kept local — presentation only) */

function Field({ label, error, children, hint }: { label: string; error?: string; children: React.ReactNode; hint?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-bold text-charcoal-700">{label}</span>
      {children}
      {hint && !error && <span className="mt-1 block text-xs text-charcoal-400">{hint}</span>}
      {error && (
        <span role="alert" className="mt-1.5 flex items-center gap-1 text-xs font-bold text-red-600">
          <AlertTriangle className="size-3.5" aria-hidden />
          {error}
        </span>
      )}
    </label>
  );
}

const inputCls = (hasError: boolean) =>
  cn(
    'w-full rounded-xl border bg-gray-50 px-4 py-3 text-charcoal-900 outline-none transition placeholder:text-charcoal-300',
    hasError
      ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-100'
      : 'border-gray-200 focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-100'
  );

export default function RegistrationPage() {
  const { t, tx } = useI18n();
  const [searchParams] = useSearchParams();
  const [applicantType, setApplicantType] = useState<'student' | 'teacher' | null>(() =>
    searchParams.get('course') ? 'student' : null
  );
  const [step, setStep] = useState(1);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{ reference: string } | null>(null);

  const { data: courses, loading, error, refetch } = useService<Paginated<CourseType>>(() => coursesService.getAll(), []);

  const methods = useForm<RegistrationFormValues>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(registrationSchema) as any,
    mode: 'onTouched',
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      age: undefined as unknown as number,
      courseSlug: searchParams.get('course') ?? '',
      format: 'onsite',
      notes: '',
    },
  });

  const {
    register,
    handleSubmit,
    watch,
    trigger,
    formState: { errors, isSubmitting },
  } = methods;

  const courseSlug = watch('courseSlug');
  const courseList: CourseType[] = courses?.results ?? [];
  const selectedCourse = courseList.find((c: CourseType) => c.slug === courseSlug);

  const stepFields: Record<number, (keyof RegistrationFormValues)[]> = {
    1: ['fullName', 'phone', 'email', 'age'],
    2: ['courseSlug', 'format'],
    3: [],
  };

  async function goNext() {
    const valid = await trigger(stepFields[step]);
    if (valid) setStep((s) => Math.min(s + 1, TOTAL_STEPS));
  }

  const onSubmit: SubmitHandler<RegistrationFormValues> = async (values) => {
    setSubmitError(null);
    try {
      const result = await registrationsService.create({
        fullName: values.fullName,
        phone: values.phone,
        email: values.email || undefined,
        age: values.age,
        courseSlug: values.courseSlug,
        format: values.format,
        notes: values.notes || undefined,
      });
      setReceipt(result);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setSubmitError(t('register.errorTitle'));
    }
  };

  const applicantTypeSelector = (
    <fieldset className="grid gap-4 sm:grid-cols-2">
      <legend className="sr-only">{t('register.typePrompt')}</legend>
      <button
        type="button"
        onClick={() => setApplicantType('student')}
        aria-pressed={applicantType === 'student'}
        className={cn(
          'group flex min-h-36 items-center gap-4 rounded-2xl border-2 bg-white p-5 text-start shadow-card transition hover:-translate-y-1 hover:shadow-card-hover',
          applicantType === 'student' ? 'border-brand-600 ring-2 ring-brand-100' : 'border-gray-100 hover:border-brand-300'
        )}
      >
        <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient text-white">
          <GraduationCap className="size-7" aria-hidden />
        </span>
        <span>
          <span className="block font-display text-lg font-extrabold text-charcoal-900">{t('register.studentTitle')}</span>
          <span className="mt-1 block text-sm leading-relaxed text-charcoal-500">{t('register.studentDescription')}</span>
        </span>
      </button>
      <button
        type="button"
        onClick={() => setApplicantType('teacher')}
        aria-pressed={applicantType === 'teacher'}
        className={cn(
          'group flex min-h-36 items-center gap-4 rounded-2xl border-2 bg-white p-5 text-start shadow-card transition hover:-translate-y-1 hover:shadow-card-hover',
          applicantType === 'teacher' ? 'border-brand-600 ring-2 ring-brand-100' : 'border-gray-100 hover:border-brand-300'
        )}
      >
        <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-gold-gradient text-charcoal-900">
          <Briefcase className="size-7" aria-hidden />
        </span>
        <span>
          <span className="block font-display text-lg font-extrabold text-charcoal-900">{t('register.teacherTitle')}</span>
          <span className="mt-1 block text-sm leading-relaxed text-charcoal-500">{t('register.teacherDescription')}</span>
        </span>
      </button>
    </fieldset>
  );

  if (loading && applicantType === 'student') return <Spinner />;
  if (error && applicantType === 'student') return <div className="container-app section-padding"><ErrorState onRetry={refetch} /></div>;

  /* Success state */
  if (receipt) {
    return (
      <>
        <PageHero title={t('register.title')} />
        <section className="section-padding bg-gray-50">
          <div className="container-app max-w-xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-3xl border border-green-100 bg-white p-8 text-center shadow-card"
              role="status"
            >
              <span className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-green-100">
                <CheckCircle2 className="size-9 text-green-600" aria-hidden />
              </span>
              <h2 className="font-display text-2xl font-extrabold text-charcoal-900">{t('register.successTitle')}</h2>
              <p className="mt-3 leading-[170%] text-charcoal-600">{t('register.successBody')}</p>
              <p className="mt-4 inline-block rounded-xl bg-brand-50 px-5 py-2.5 font-bold text-brand-700">
                {t('register.reference')}: <span dir="ltr">{receipt.reference}</span>
              </p>
              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <LinkButton to={ROUTES.home} variant="outline">
                  {t('register.backToHome')}
                </LinkButton>
                <Button
                  variant="primary"
                  onClick={() => {
                    setReceipt(null);
                    setStep(1);
                    methods.reset();
                  }}
                >
                  {t('register.again')}
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </>
    );
  }

  if (!applicantType) {
    return (
      <>
        <PageHero title={t('register.title')} subtitle={t('register.subtitle')} />
        <section className="section-padding bg-gray-50">
          <div className="container-app max-w-4xl">
            <h2 className="mb-6 text-center font-display text-2xl font-extrabold text-charcoal-900">{t('register.typePrompt')}</h2>
            {applicantTypeSelector}
          </div>
        </section>
      </>
    );
  }

  if (applicantType === 'teacher') {
    return (
      <>
        <PageHero title={t('register.title')} subtitle={t('register.subtitle')} />
        <section className="section-padding bg-gray-50">
          <div className="container-app max-w-4xl">
            <h2 className="mb-6 text-center font-display text-2xl font-extrabold text-charcoal-900">{t('register.typePrompt')}</h2>
            {applicantTypeSelector}
            <div className="mt-8 overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-card">
              <iframe
                src="https://docs.google.com/forms/d/e/1FAIpQLSeuhhNjf2ISTHaW1zu9sJ4KpHB-nXXVC1oHr9JkrJ2muae_GA/viewform?embedded=true"
                title={t('register.teacherTitle')}
                className="block h-[1600px] w-full border-0"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
            <p className="mt-4 text-center text-sm text-charcoal-500">
              {t('register.formNotLoading')}{' '}
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSeuhhNjf2ISTHaW1zu9sJ4KpHB-nXXVC1oHr9JkrJ2muae_GA/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-brand-700 underline underline-offset-4"
              >
                {t('register.openForm')}
              </a>
            </p>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero title={t('register.title')} subtitle={t('register.subtitle')} />
      <section className="section-padding bg-gray-50">
        <div className="container-app max-w-2xl">
          <h2 className="mb-6 text-center font-display text-2xl font-extrabold text-charcoal-900">{t('register.typePrompt')}</h2>
          {applicantTypeSelector}
          <div className="mt-8">
          {/* Stepper */}
          <ol className="mb-8 flex items-center gap-2" aria-label={t('register.stepOf', { current: step, total: TOTAL_STEPS })}>
            {[1, 2, 3].map((n) => (
              <li key={n} className="flex flex-1 items-center gap-2">
                <span
                  className={cn(
                    'flex size-9 shrink-0 items-center justify-center rounded-full font-display text-sm font-black transition-colors',
                    n < step
                      ? 'bg-green-500 text-white'
                      : n === step
                        ? 'bg-brand-700 text-white'
                        : 'bg-gray-200 text-charcoal-400'
                  )}
                  aria-current={n === step ? 'step' : undefined}
                >
                  {n < step ? <CheckCircle2 className="size-5" aria-hidden /> : n}
                </span>
                {n < 3 && <span className={cn('h-1 flex-1 rounded-full', n < step ? 'bg-green-500' : 'bg-gray-200')} aria-hidden />}
              </li>
            ))}
          </ol>
          <p className="mb-6 text-center text-sm font-bold text-charcoal-500">
            {t('register.stepOf', { current: step, total: TOTAL_STEPS })}: {t(`register.step${step}`)}
          </p>

          <FormProvider {...methods}>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="rounded-3xl border border-gray-100 bg-white p-6 shadow-card sm:p-8"
              noValidate
            >
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-5"
                  >
                    <Field label={t('register.fullName')} error={errors.fullName?.message ? t('validation.fullNameMin') : undefined}>
                      <input {...register('fullName')} className={inputCls(!!errors.fullName)} placeholder={t('register.fullNamePlaceholder')} autoComplete="name" />
                    </Field>

                    <Field label={t('register.phone')} error={errors.phone?.message ? t('validation.phoneInvalid') : undefined}>
                      <input {...register('phone')} type="tel" dir="ltr" inputMode="tel" className={inputCls(!!errors.phone)} placeholder={t('register.phonePlaceholder')} autoComplete="tel" />
                    </Field>

                    <Field
                      label={t('register.email')}
                      error={errors.email?.message ? t('validation.emailInvalid') : undefined}
                    >
                      <input {...register('email')} type="email" dir="ltr" inputMode="email" className={inputCls(!!errors.email)} placeholder={t('register.emailPlaceholder')} autoComplete="email" />
                    </Field>

                    <Field label={t('register.age')} error={errors.age?.message ? t('validation.ageRange') : undefined}>
                      <input {...register('age')} type="number" min={6} max={80} inputMode="numeric" className={inputCls(!!errors.age)} placeholder={t('register.agePlaceholder')} />
                    </Field>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-5"
                  >
                    <Field label={t('register.course')} error={errors.courseSlug?.message ? t('validation.courseRequired') : undefined}>
                      <select
                        {...register('courseSlug')}
                        className={cn(inputCls(!!errors.courseSlug), 'appearance-none')}
                        defaultValue={courseSlug || ''}
                      >
                        <option value="" disabled>
                          {t('register.coursePlaceholder')}
                        </option>
                        {courseList.map((c: CourseType) => (
                          <option key={c.id} value={c.slug}>
                            {tx(c.title)}
                          </option>
                        ))}
                      </select>
                    </Field>

                    {selectedCourse && (
                      <div className="flex items-center gap-3 rounded-2xl border border-brand-100 bg-brand-50 p-4">
                        <img src={selectedCourse.image} alt="" className="size-14 rounded-xl object-cover" />
                        <div className="text-sm">
                          <p className="font-bold text-charcoal-900">{tx(selectedCourse.title)}</p>
                          <p className="mt-0.5 text-charcoal-500">
                            {t(`programs.level.${selectedCourse.level}`)} · {selectedCourse.durationWeeks} {t('programs.weeks')}
                          </p>
                        </div>
                      </div>
                    )}

                    <fieldset>
                      <legend className="mb-2 text-sm font-bold text-charcoal-700">{t('register.format')}</legend>
                      <div className="grid gap-3 sm:grid-cols-3">
                        {FORMATS.map((f) => (
                          <label
                            key={f}
                            className={cn(
                              'flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 px-4 py-3 text-sm font-bold transition-all has-[:checked]:border-brand-600 has-[:checked]:bg-brand-50 has-[:checked]:text-brand-700',
                              errors.format ? 'border-red-200' : 'border-gray-200 hover:border-brand-300'
                            )}
                          >
                            <input {...register('format')} type="radio" value={f} className="sr-only" />
                            {t(`programs.format.${f}`)}
                          </label>
                        ))}
                      </div>
                      {errors.format && (
                        <p role="alert" className="mt-1.5 text-xs font-bold text-red-600">
                          {t('validation.formatRequired')}
                        </p>
                      )}
                    </fieldset>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-5"
                  >
                    <div className="rounded-2xl border border-gray-100 bg-gray-50 p-5">
                      <h3 className="mb-3 font-display font-extrabold text-charcoal-900">{t('register.summary')}</h3>
                      <dl className="space-y-2 text-sm">
                        {[
                          [t('register.fullName'), watch('fullName')],
                          [t('register.phone'), watch('phone')],
                          [t('register.email'), watch('email') || 'N/A'],
                          [t('register.age'), String(watch('age') ?? '')],
                          [t('register.course'), selectedCourse ? tx(selectedCourse.title) : t('common.notProvided')],
                          [t('register.format'), t(`programs.format.${watch('format')}`)],
                        ].map(([label, value]) => (
                          <div key={label} className="flex justify-between gap-4 border-b border-gray-100 pb-2 last:border-0">
                            <dt className="font-bold text-charcoal-500">{label}</dt>
                            <dd className="text-end font-semibold text-charcoal-800">{value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    <Field label={t('register.notes')}>
                      <textarea {...register('notes')} rows={4} className={inputCls(false)} placeholder={t('register.notesPlaceholder')} />
                    </Field>
                  </motion.div>
                )}
              </AnimatePresence>

              {submitError && (
                <div role="alert" className="mt-5 flex items-center gap-2 rounded-xl border border-red-100 bg-red-50 p-4 text-sm font-bold text-red-700">
                  <AlertTriangle className="size-5 shrink-0" aria-hidden />
                  {submitError}
                </div>
              )}

              {/* Nav buttons */}
              <div className="mt-8 flex items-center justify-between gap-3">
                {step > 1 ? (
                  <Button type="button" variant="outline" onClick={() => setStep((s) => s - 1)} icon={<ChevronRight className="size-5 rtl:rotate-180" aria-hidden />}>
                    {t('common.back')}
                  </Button>
                ) : (
                  <Link
                    to={ROUTES.home}
                    className="inline-flex items-center gap-1.5 rounded-xl px-4 py-3 text-sm font-bold text-charcoal-500 transition hover:text-brand-700"
                  >
                    <ChevronRight className="size-4 rtl:rotate-180" aria-hidden />
                    {t('register.backToHome')}
                  </Link>
                )}

                {step < TOTAL_STEPS ? (
                  <Button type="button" onClick={goNext} icon={<ChevronLeft className="size-5 rtl:rotate-180" aria-hidden />}>
                    {t('common.next')}
                  </Button>
                ) : (
                  <Button type="submit" variant="gold" size="lg" loading={isSubmitting} icon={<GraduationCap className="size-5" aria-hidden />}>
                    {isSubmitting ? t('register.submitting') : t('register.submit')}
                  </Button>
                )}
              </div>
            </form>
          </FormProvider>

          </div>
        </div>
      </section>
    </>
  );
}

import type { ReactNode } from 'react';
import { AlertTriangle, Inbox, Loader2, RefreshCw } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { cn } from '@/utils/cn';

export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = 'center',
  light = false,
}: {
  kicker?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'start';
  light?: boolean;
}) {
  return (
    <div className={cn('mb-10 max-w-2xl md:mb-14', align === 'center' ? 'mx-auto text-center' : 'text-start')}>
      {kicker && (
        <span
          className={cn(
            'mb-3 inline-block rounded-full px-4 py-1 text-sm font-bold tracking-wide',
            light ? 'bg-white/10 text-gold-300' : 'bg-brand-50 text-brand-700'
          )}
        >
          {kicker}
        </span>
      )}
      <h2
        className={cn(
          'font-display text-3xl font-extrabold leading-[120%] text-balance md:text-4xl lg:text-[2.75rem]',
          light ? 'text-white' : 'text-charcoal-900'
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={cn('mt-4 text-base leading-[150%] md:text-lg', light ? 'text-white/75' : 'text-charcoal-500')}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function Spinner({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center justify-center py-20', className)} role="status" aria-live="polite">
      <Loader2 className="size-10 animate-spin text-brand-600" aria-hidden />
      <span className="sr-only">Loading…</span>
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="animate-pulse overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-card">
      <div className="h-48 bg-gray-200" />
      <div className="space-y-3 p-6">
        <div className="h-4 w-3/4 rounded bg-gray-200" />
        <div className="h-3 w-full rounded bg-gray-100" />
        <div className="h-3 w-2/3 rounded bg-gray-100" />
      </div>
    </div>
  );
}

export function SkeletonGrid({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

export function ErrorState({ onRetry, message }: { onRetry?: () => void; message?: string }) {
  const { t } = useI18n();
  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border border-red-100 bg-red-50 px-6 py-14 text-center">
      <AlertTriangle className="size-10 text-red-500" aria-hidden />
      <p className="max-w-md text-charcoal-600">{message ?? t('common.error')}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 font-bold text-white transition hover:bg-red-700"
        >
          <RefreshCw className="size-4" aria-hidden />
          {t('common.retry')}
        </button>
      )}
    </div>
  );
}

export function EmptyState({ message, icon }: { message?: string; icon?: ReactNode }) {
  const { t } = useI18n();
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-gray-200 bg-gray-50 px-6 py-16 text-center">
      {icon ?? <Inbox className="size-10 text-gray-400" aria-hidden />}
      <p className="text-charcoal-500">{message ?? t('common.empty')}</p>
    </div>
  );
}

export function DemoBadge({ label }: { label?: string }) {
  const { t } = useI18n();
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-gold-400/60 bg-gold-50 px-2.5 py-0.5 text-xs font-bold text-gold-600">
      <span className="size-1.5 rounded-full bg-gold-400" aria-hidden />
      {label ?? t('common.demoData')}
    </span>
  );
}

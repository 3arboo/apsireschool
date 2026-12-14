import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { useI18n } from '@/i18n/I18nProvider';
import { statisticsService } from '@/services/api';
import { useService } from '@/hooks/useService';
import { SectionHeading, Spinner, ErrorState } from '@/components/ui/Feedback';
import type { Statistic } from '@/types';

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(value * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} dir="ltr" className="font-display text-4xl font-black text-gold-400 md:text-5xl">
      {display}
      {suffix}
    </span>
  );
}

export function StatsSection() {
  const { t, tx } = useI18n();
  const { data, loading, error, refetch } = useService(() => statisticsService.getAll(), []);

  return (
    <section className="bg-hero-gradient relative overflow-hidden">
      <div className="decorative-grid absolute inset-0" aria-hidden />
      <div className="container-app relative section-padding">
        <SectionHeading light kicker={t('home.statsKicker')} title={t('home.statsTitle')} />
        {loading ? (
          <Spinner />
        ) : error ? (
          <ErrorState onRetry={refetch} />
        ) : (
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {data?.map((stat: Statistic) => (
              <div
                key={stat.id}
                className="flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur"
              >
                <CountUp value={stat.value} suffix={stat.suffix} />
                <p className="text-sm font-semibold text-white/80">{tx(stat.label)}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

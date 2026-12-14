import { Star, Quote } from 'lucide-react';
import type { Testimonial } from '@/types';
import { useI18n } from '@/i18n/I18nProvider';

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const { tx } = useI18n();

  return (
    <figure className="flex h-full flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-card">
      <Quote className="size-8 text-brand-200" aria-hidden />
      <blockquote className="flex-1 text-sm leading-[170%] text-charcoal-600">“{tx(testimonial.quote)}”</blockquote>
      <figcaption className="flex items-center gap-3 border-t border-gray-100 pt-4">
        <span
          className="flex size-10 items-center justify-center rounded-full bg-brand-gradient font-display text-base font-extrabold text-white"
          aria-hidden
        >
          {testimonial.authorName.trim().charAt(0)}
        </span>
        <div>
          <p className="font-bold text-charcoal-900">{testimonial.authorName}</p>
          <p className="text-xs text-charcoal-500">{tx(testimonial.authorRole)}</p>
        </div>
        <span className="ms-auto flex gap-0.5" aria-label={`${testimonial.rating}/5`}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={i < testimonial.rating ? 'size-4 fill-gold-400 text-gold-400' : 'size-4 text-gray-200'}
              aria-hidden
            />
          ))}
        </span>
      </figcaption>
    </figure>
  );
}

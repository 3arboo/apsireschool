import { ArrowUp, MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useI18n } from '@/i18n/I18nProvider';
import { SITE } from '@/utils/constants';

export function FloatingActions() {
  const { t } = useI18n();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 z-40 flex flex-col gap-3 ltr:right-5 rtl:left-5">
      <AnimatePresence>
        {visible && (
          <motion.button
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex size-11 items-center justify-center rounded-full bg-charcoal-800 text-white shadow-card transition hover:bg-charcoal-700"
            aria-label="Scroll to top"
          >
            <ArrowUp className="size-5" aria-hidden />
          </motion.button>
        )}
      </AnimatePresence>

      <a
        href={SITE.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 rounded-full bg-green-500 py-3 px-4 font-bold text-white shadow-card transition hover:bg-green-600"
        aria-label={t('contact.whatsappCta')}
      >
        <MessageCircle className="size-5" aria-hidden />
        <span className="hidden text-sm sm:inline">{t('common.whatsapp')}</span>
      </a>
    </div>
  );
}

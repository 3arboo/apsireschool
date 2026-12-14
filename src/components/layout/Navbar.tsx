import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, Menu, Phone, X } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { LOCALES, LOCALE_META } from '@/i18n/locales';
import type { Locale } from '@/types';
import { ROUTES, SITE } from '@/utils/constants';
import { cn } from '@/utils/cn';
import { LinkButton } from '@/components/ui/Button';

const NAV = [
  { key: 'nav.home', to: ROUTES.home },
  { key: 'nav.about', to: ROUTES.about },
  { key: 'nav.programs', to: ROUTES.programs, mega: true },
  { key: 'nav.team', to: ROUTES.team },
  { key: 'nav.gallery', to: ROUTES.gallery },
  { key: 'nav.news', to: ROUTES.news },
  { key: 'nav.contact', to: ROUTES.contact },
];

const MEGA_LINKS = [
  { key: 'programs.categories.academic', to: `${ROUTES.programs}?category=academic-support` },
  { key: 'programs.categories.languages', to: `${ROUTES.programs}?category=languages` },
  { key: 'programs.categories.professional', to: `${ROUTES.programs}?category=professional-training` },
  { key: 'programs.categories.children', to: `${ROUTES.programs}?category=children-programs` },
  { key: 'programs.categories.online', to: `${ROUTES.programs}?category=online-learning` },
];

function LanguageSwitcher({ onPick }: { onPick?: () => void }) {
  const { locale, setLocale, t } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={t('nav.language')}
        className="inline-flex items-center gap-1 rounded-lg px-2 py-2 text-sm font-bold text-charcoal-700 transition hover:bg-brand-50 hover:text-brand-700 whitespace-nowrap"
      >
        {LOCALE_META[locale].flag}
        {LOCALE_META[locale].nativeLabel}
        <ChevronDown className={cn('size-4 transition-transform', open && 'rotate-180')} aria-hidden />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="absolute z-50 mt-1 w-40 overflow-hidden rounded-xl border border-gray-100 bg-white py-1 shadow-card ltr:right-0 rtl:left-0"
          >
            {LOCALES.map((l: Locale) => (
              <li key={l}>
                <button
                  onClick={() => {
                    setLocale(l);
                    setOpen(false);
                    onPick?.();
                  }}
                  className={cn(
                    'flex w-full items-center gap-2 px-4 py-2.5 text-sm font-semibold transition hover:bg-brand-50',
                    l === locale ? 'text-brand-700' : 'text-charcoal-700'
                  )}
                >
                  <span>{LOCALE_META[l].flag}</span>
                  <span className="flex-1 text-start">{LOCALE_META[l].nativeLabel}</span>
                  {l === locale && <Check className="size-4" aria-hidden />}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Navbar() {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const linkCls = ({ isActive }: { isActive: boolean }) =>
    cn(
      'relative whitespace-nowrap rounded-lg px-1.5 py-2 text-xs font-bold transition-colors xl:px-2 xl:text-sm',
      isActive ? 'text-brand-700' : 'text-charcoal-600 hover:text-brand-700'
    );

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled ? 'bg-white/95 shadow-card backdrop-blur' : 'bg-white'
      )}
    >
      <div className="container-app flex h-16 items-center justify-between gap-2 md:h-20 xl:gap-3">
        <Link to={ROUTES.home} className="flex shrink-0 items-center gap-2" aria-label="ASPIRE SCHOOL home">
          <img
            src="/aspirelogo.png"
            alt=""
            className="size-10 rounded-xl object-cover shadow-card md:size-11"
          />
          <span className="leading-tight">
            <span className="block whitespace-nowrap font-display text-sm font-extrabold tracking-wide text-charcoal-900 md:text-base xl:text-lg">
              ASPIRE <span className="text-brand-700">SCHOOL</span>
            </span>
            <span className="block whitespace-nowrap text-[9px] font-bold tracking-[0.16em] text-gold-500 md:text-[10px]">
              {t('footer.knowledgeIsPower').toUpperCase()}
            </span>
          </span>
        </Link>

        <nav className="hidden shrink-0 items-center gap-0 lg:flex" aria-label="Main">
          {NAV.map((item) =>
            item.mega ? (
              <div
                key={item.key}
                className="relative"
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}
              >
                <NavLink to={item.to} className={linkCls} end>
                  <span className="inline-flex items-center gap-1">
                    {t(item.key)}
                    <ChevronDown className="size-3.5" aria-hidden />
                  </span>
                </NavLink>
                <AnimatePresence>
                  {megaOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18 }}
                      className="absolute top-full w-60 overflow-hidden rounded-2xl border border-gray-100 bg-white p-2 shadow-card-hover ltr:left-1/2 rtl:right-1/2 ltr:-translate-x-1/2 rtl:translate-x-1/2"
                    >
                      {MEGA_LINKS.map((m) => (
                        <Link
                          key={m.key}
                          to={m.to}
                          className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-charcoal-700 transition hover:bg-brand-50 hover:text-brand-700"
                        >
                          {t(m.key)}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <NavLink key={item.key} to={item.to} className={linkCls} end={item.to === ROUTES.home}>
                {t(item.key)}
              </NavLink>
            )
          )}
        </nav>

        <div className="flex shrink-0 items-center gap-1">
          <div className="hidden md:block">
            <LanguageSwitcher />
          </div>
          <a
            href={`tel:${SITE.phoneInternational}`}
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-xl border-2 border-brand-700 px-2.5 py-2 text-xs font-bold text-brand-700 transition hover:bg-brand-700 hover:text-white xl:inline-flex xl:px-3 xl:text-sm"
          >
            <Phone className="size-4" aria-hidden />
            <span dir="ltr">{SITE.phone}</span>
          </a>
          <div className="hidden md:block">
            <LinkButton to={ROUTES.register} variant="primary" size="sm" className="whitespace-nowrap px-2.5 md:text-xs xl:px-3 xl:text-sm">
              {t('nav.register')}
            </LinkButton>
          </div>

          <button
            onClick={() => setMobileOpen(true)}
            className="rounded-lg p-2 text-charcoal-800 transition hover:bg-brand-50 lg:hidden"
            aria-label={t('nav.menu')}
            aria-expanded={mobileOpen}
          >
            <Menu className="size-6" aria-hidden />
          </button>
        </div>
      </div>

      {createPortal(
        <AnimatePresence>
          {mobileOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[60] bg-charcoal-900/50 lg:hidden"
                onClick={() => setMobileOpen(false)}
              />
              <motion.nav
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'tween', duration: 0.25 }}
                className="fixed inset-y-0 z-[70] flex h-[100dvh] max-h-[100dvh] w-80 max-w-[85vw] flex-col bg-white shadow-2xl ltr:right-0 rtl:left-0 lg:hidden"
                aria-label="Mobile"
              >
              <div className="flex items-center justify-between border-b border-gray-100 p-4">
                <span className="flex items-center gap-2.5">
                  <img src="/aspirelogo.png" alt="" className="size-9 rounded-lg object-cover" />
                  <span className="font-display text-lg font-extrabold text-brand-700">ASPIRE SCHOOL</span>
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg p-2 text-charcoal-700 transition hover:bg-brand-50"
                  aria-label={t('nav.close')}
                >
                  <X className="size-6" aria-hidden />
                </button>
              </div>

              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4">
                <ul className="space-y-1">
                  {NAV.map((item) => (
                    <li key={item.key}>
                      <NavLink
                        to={item.to}
                        end={item.to === ROUTES.home}
                        className={({ isActive }) =>
                          cn(
                            'block rounded-xl px-4 py-3 text-base font-bold transition',
                            isActive ? 'bg-brand-50 text-brand-700' : 'text-charcoal-700 hover:bg-gray-50'
                          )
                        }
                      >
                        {t(item.key)}
                      </NavLink>
                    </li>
                  ))}
                </ul>

                <p className="mb-2 mt-6 px-4 text-xs font-bold uppercase tracking-wider text-charcoal-500">
                  {t('nav.programsSub')}
                </p>
                <ul className="space-y-1">
                  {MEGA_LINKS.map((m) => (
                    <li key={m.key}>
                      <Link
                        to={m.to}
                        className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-charcoal-600 transition hover:bg-brand-50 hover:text-brand-700"
                      >
                        {t(m.key)}
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center justify-between border-t border-gray-100 px-4 pt-4 md:hidden">
                  <span className="text-sm font-bold text-charcoal-600">{t('nav.language')}</span>
                  <LanguageSwitcher onPick={() => setMobileOpen(false)} />
                </div>
              </div>

              <div className="border-t border-gray-100 p-4">
                <LinkButton to={ROUTES.register} className="w-full">
                  {t('nav.register')}
                </LinkButton>
              </div>
              </motion.nav>
            </>
          )}
        </AnimatePresence>,
        document.body
      )}
    </header>
  );
}

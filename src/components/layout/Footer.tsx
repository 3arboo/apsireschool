import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { ROUTES, SITE } from '@/utils/constants';

const QUICK_LINKS = [
  { key: 'nav.about', to: ROUTES.about },
  { key: 'nav.team', to: ROUTES.team },
  { key: 'nav.gallery', to: ROUTES.gallery },
  { key: 'nav.news', to: ROUTES.news },
  { key: 'nav.contact', to: ROUTES.contact },
];

const PROGRAM_LINKS = [
  { key: 'programs.categories.academic', to: `${ROUTES.programs}?category=academic-support` },
  { key: 'programs.categories.languages', to: `${ROUTES.programs}?category=languages` },
  { key: 'programs.categories.professional', to: `${ROUTES.programs}?category=professional-training` },
  { key: 'programs.categories.children', to: `${ROUTES.programs}?category=children-programs` },
  { key: 'programs.categories.online', to: `${ROUTES.programs}?category=online-learning` },
];

export function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-charcoal-900 text-white">
      <div className="container-app grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4 lg:py-16">
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <img src="/aspirelogo.png" alt="" className="size-11 rounded-xl object-cover" />
            <div className="leading-tight">
              <p className="font-display text-lg font-extrabold">ASPIRE SCHOOL</p>
              <p className="text-sm text-gold-400">أسباير سكول</p>
            </div>
          </div>
          <p className="text-sm leading-[170%] text-white/70">{t('footer.about')}</p>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">{t('footer.knowledgeIsPower')}</p>
        </div>

        <nav aria-label={t('footer.quickLinks')}>
          <h3 className="mb-4 font-display text-base font-extrabold">{t('footer.quickLinks')}</h3>
          <ul className="space-y-2.5">
            {QUICK_LINKS.map((l) => (
              <li key={l.key}>
                <Link to={l.to} className="text-sm text-white/70 transition hover:text-gold-400">
                  {t(l.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t('footer.programs')}>
          <h3 className="mb-4 font-display text-base font-extrabold">{t('footer.programs')}</h3>
          <ul className="space-y-2.5">
            {PROGRAM_LINKS.map((l) => (
              <li key={l.key}>
                <Link to={l.to} className="text-sm text-white/70 transition hover:text-gold-400">
                  {t(l.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="mb-4 font-display text-base font-extrabold">{t('footer.contactInfo')}</h3>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold-400" aria-hidden />
              <span>{t('contact.addressValue')}</span>
            </li>
            <li>
              <a href={`tel:${SITE.phoneInternational}`} className="flex items-center gap-2.5 transition hover:text-gold-400">
                <Phone className="size-4 shrink-0 text-gold-400" aria-hidden />
                <span dir="ltr">{SITE.phone}</span>
              </a>
            </li>
            <li>
              <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 transition hover:text-gold-400">
                <Instagram className="size-4 shrink-0 text-gold-400" aria-hidden />
                @{SITE.instagram}
              </a>
            </li>
            <li>
              <a href={SITE.facebookUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 transition hover:text-gold-400">
                <Facebook className="size-4 shrink-0 text-gold-400" aria-hidden />
                {t('common.facebook')}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="size-4 shrink-0 text-gold-400" aria-hidden />
              <span dir="ltr">contact@aspire-school.dz</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-app flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/50 sm:flex-row">
          <p>
            © {year} ASPIRE SCHOOL · {t('footer.rights')}
          </p>
          <p>{t('footer.staticPrototype')}</p>
        </div>
      </div>
    </footer>
  );
}

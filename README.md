# ASPIRE SCHOOL — Frontend

Premium, multilingual (Arabic / French / English), fully responsive frontend for
**ASPIRE SCHOOL** (أسباير سكول) — a private language and training center in
El Oued, Algeria.

**This project is frontend-only.** It runs entirely in the browser on mock data
and is architected for a seamless future integration with a separate
Django REST Framework backend (see `DJANGO_API_INTEGRATION.md`).

## Tech stack

- React 18 + TypeScript (strict)
- Vite
- Tailwind CSS (custom brand design system)
- React Router DOM
- Framer Motion (animations)
- React Hook Form + Zod (forms and validation)
- Lucide React (icons)

## Getting started

```bash
npm install
npm run dev      # start dev server
npm run build    # production build
npm run preview  # preview the production build
```

Copy `.env.example` to `.env` and adjust `VITE_API_BASE_URL` when the Django
backend becomes available.

## Features

- **Pages**: Home, About, Programs (search + category filters + load more),
  Course Details, Team, Trainer Profile, Gallery (lightbox), News, Article,
  Registration (3-step validated form), Contact, 404.
- **i18n**: Arabic (default, RTL), French, English — switchable from the
  navigation; direction flips automatically.
- **Design system**: brand purple/violet/magenta/gold palette on charcoal,
  consistent 8px spacing, responsive from small phones to wide desktops.
- **States**: every data view has loading, empty, and error treatments, ready
  for real API latency.
- **Accessibility**: semantic landmarks, labeled controls, keyboard-navigable
  lightbox and menus, visible focus rings.
- **Honest content**: statistics, testimonials, trainer profiles, and prices
  are clearly marked as demo/sample data and never presented as official
  institutional facts.

## Project structure

```
src/
  components/
    cards/        CourseCard, TrainerCard, CategoryCard, NewsCard, TestimonialCard
    common/       ErrorBoundary
    layout/       Navbar, Footer, FloatingActions
    sections/     PageHero + home page sections
    ui/           Button, Feedback (spinners, skeletons, empty/error states)
  data/           mockData.ts — editable mock content
  hooks/          useService — generic async data loading
  i18n/           I18nProvider, locales, translations (ar/fr/en)
  layouts/        MainLayout
  pages/          Home, About, Programs, CourseDetails, Team, Gallery,
                  News, Registration, Contact
  routes/         Router configuration
  services/api/   Client + domain services (the Django integration point)
  types/          Shared TypeScript interfaces
  utils/          Constants, validation schemas, class helper
```

## Connecting the backend

All data flows through the service layer in `src/services/api/`. Pages never
import mock arrays directly (except purely static decoration). When the Django
API is ready:

1. Set `VITE_USE_MOCK_API=false` in `.env`.
2. Point `VITE_API_BASE_URL` to your API.
3. Replace/adjust endpoint paths in each service to match your serializers.

See `DJANGO_API_INTEGRATION.md` for the expected endpoints and JSON shapes.

## Contact (verified institutional info)

- Address: Cité 400 Logements, El Oued, Algeria
- Phone: 0667260051
- Instagram: @aspire_school39
# apsireschool

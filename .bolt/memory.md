# Project memory

## Product intent & audience

- ASPIRE SCHOOL: multi-page educational/training school website (Vite + React) targeting Arabic-speaking learners, with French and English support.
- Fully interactive pages: Home (13 sections: hero, intro, categories, featured courses, why-us, learning journey, team, animated stats, testimonials, gallery preview, news, Instagram strip, registration CTA), About, Programs catalog (live search, category filters, "load more"), Course Details (objectives, modules, schedule, trainer sidebar, related courses), Team + trainer profiles, Gallery (keyboard-navigable lightbox), News + article pages, 3-step validated Registration form, Contact (map placeholder), 404.
- Built to integrate with a future Django backend; content flows through a service layer returning clearly-labeled mock data (stats, testimonials, trainer profiles, prices marked as demo). Integration contract documented in `DJANGO_API_INTEGRATION.md` (env vars + endpoint paths + registration JSON shape).

## Brand personality & voice

- Educational, aspirational, professional; warm but credible.
- Honest about demo status: registration form shows a demo reference number and states nothing is saved to a real database yet.

## Visual design & UX direction

- Palette: deep purple, magenta, and gold on dark charcoal.
- Typography: Cairo font for Arabic; fonts/direction switch with language.
- Full RTL support — Arabic is the default language; language switcher flips entire interface, fonts, and text direction instantly (Arabic/French/English).
- Real educational photography; hover animations; consistent design system across all screens.
- Accessibility/UX details: keyboard-navigable gallery lightbox, validated multi-step registration form.

## Decisions, constraints & rationale

- Stack per `.bolt/prompt`: Vite + React (JSX/TSX), Tailwind, lucide-react icons, `@/` path alias.
- Service-layer abstraction between UI and data so swapping mocks for Django API endpoints requires only env config + endpoint paths.
- Router with React Router including an ErrorBoundary made compatible with React Router; typecheck and production build pass, zero lint errors (only harmless fast-refresh warnings).
- Related-courses fetch guarded to wait for course load (avoids race/edge case).

## Open questions & assumptions

- Django API not yet built; mock data must be replaced (statistics, testimonials, trainer profiles, prices are demo placeholders).
- Contact map is a placeholder — real map/embed TBD.
- Exact branding assets (logo, real photos) may need replacement before production.
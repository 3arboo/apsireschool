# Django REST Framework — API Integration Guide

This document describes the contract the ASPIRE SCHOOL frontend expects from
your future Django REST Framework backend. Nothing here is implemented yet:
the frontend currently serves local mock data through a service layer.

## 1. Enabling real API calls

1. Copy `.env.example` to `.env`.
2. Set:

   ```env
   VITE_API_BASE_URL=http://127.0.0.1:8000/api/v1
   VITE_USE_MOCK_API=false
   ```

3. When `VITE_USE_MOCK_API=false`, every service in `src/services/api/` issues
   real HTTP requests through `request()` in `src/services/api/client.ts`.

The client sends these headers on every request:

- `Content-Type: application/json`
- `Accept-Language: ar | fr | en` (current UI language — use it to return
  localized content if you store translations server-side)

## 2. Response format conventions

The frontend expects list endpoints to return DRF-style paginated responses:

```json
{
  "count": 12,
  "results": [ ... ]
}
```

Detail endpoints return the object directly. Field names must match the
TypeScript interfaces in `src/types/index.ts` (summarized below). If your
serializer uses different names, adapt the service layer — do not change page
components.

Localized fields are stored client-side as `{ ar, fr, en }`. On the backend you
can either return the same shape or return plain strings and rely on
`Accept-Language` — just keep the services as the single place that maps
backend responses to the frontend types.

## 3. Expected endpoints

| Method | Path | Used by | Returns |
| --- | --- | --- | --- |
| GET | `/categories/` | categoriesService.getAll | `Category[]` |
| GET | `/categories/{slug}/` | categoriesService.getBySlug | `Category` |
| GET | `/courses/` (`?search=&category=&status=&featured=`) | coursesService.getAll / getFeatured | paginated `Course` |
| GET | `/courses/{slug}/` | coursesService.getBySlug | `Course` |
| GET | `/courses/{slug}/related/` | coursesService.getRelated | paginated `Course` |
| GET | `/trainers/` | trainersService.getAll | paginated `Trainer` |
| GET | `/trainers/{slug}/` | trainersService.getBySlug | `Trainer` |
| POST | `/registrations/` | registrationsService.create | `RegistrationReceipt` |
| GET | `/news/` (`?limit=`) | newsService.getAll / getLatest | paginated `NewsArticle` |
| GET | `/news/{slug}/` | newsService.getBySlug | `NewsArticle` |
| GET | `/gallery/` (`?category=`) | galleryService.getAll | `GalleryItem[]` |
| GET | `/testimonials/` | testimonialsService.getAll | `Testimonial[]` |
| GET | `/statistics/` | statisticsService.getAll | `Statistic[]` |
| POST | `/contact/` | Contact page form | `202` or JSON receipt |

## 4. Entity shapes

```ts
interface Category {
  id: string; slug: string; icon: string; image: string; sortOrder: number;
  name: { ar: string; fr: string; en: string };
  description: { ar: string; fr: string; en: string };
}

interface Course {
  id: string; slug: string; image: string;
  categoryId: string; trainerId: string;
  status: 'open' | 'coming-soon' | 'closed';
  level: 'beginner' | 'intermediate' | 'advanced' | 'all';
  formats: ('onsite' | 'online' | 'hybrid')[];
  durationWeeks: number; sessionsPerWeek: number; sessionDurationHours: number;
  isFeatured: boolean; isSample: boolean;
  title: Localized; summary: Localized; description: Localized;
  audience: Localized; certificate: Localized; schedule: Localized;
  priceNote: Localized;                 // free-text price note, NOT a number
  objectives: { ar: string[]; fr: string[]; en: string[] };
  modules: { ar: string[]; fr: string[]; en: string[] };
}

interface Trainer {
  id: string; slug: string; photo: string; experienceYears: number; isSample: boolean;
  name: Localized; role: Localized; bio: Localized;
  specializations: { ar: string[]; fr: string[]; en: string[] };
}

interface NewsArticle {
  id: string; slug: string; image: string; publishedAt: string; // ISO date
  isSample: boolean;
  title: Localized; excerpt: Localized; tag: Localized;
  body: { ar: string[]; fr: string[]; en: string[] };   // paragraphs
}

interface GalleryItem {
  id: string; image: string; isSample: boolean;
  category: 'classrooms' | 'teachers' | 'students' | 'workshops' | 'events' | 'activities';
  title: Localized;
}

interface RegistrationPayload {           // POST /registrations/ body
  fullName: string;
  phone: string;                          // Algerian format, e.g. 0667260051
  email?: string;
  age: number;                            // 6–80
  courseSlug: string;
  format: 'onsite' | 'online' | 'hybrid';
  notes?: string;
}

interface RegistrationReceipt {           // POST /registrations/ response
  reference: string;
  submittedAt: string;                    // ISO datetime
}

interface Testimonial {
  id: string; authorName: string; rating: number; isSample: boolean;
  authorRole: Localized; quote: Localized;
}

interface Statistic {
  id: string; value: number; suffix: string; isDemo: boolean; label: Localized;
}
```

`type Localized = { ar: string; fr: string; en: string }`

## 5. Registration endpoint notes

The registration form is validated client-side with Zod:

- `fullName` — trimmed, min 3 chars
- `phone` — Algerian mobile format (`0` or `+213` followed by 5/6/7 + 8 digits)
- `email` — optional, valid format
- `age` — integer 6–80
- `courseSlug` — must reference an existing course slug
- `format` — one of `onsite`, `online`, `hybrid`
- `notes` — optional, max 1000 chars

Recommended backend behavior:

- Return `201 Created` with the receipt JSON on success.
- Return `400` with a field-error payload on validation problems; the frontend
  currently surfaces a generic error message, which you can upgrade to
  per-field errors by extending `registrationsService.create`.
- Re-validate everything server-side; client validation is convenience only.
- Add throttling (e.g. DRF throttle classes) to prevent spam submissions.

## 6. CORS

For local development, enable `django-cors-headers` and allow the Vite origin
(default `http://localhost:5173`), and permit the
`Content-Type`, `Accept-Language` headers.

## 7. Authentication boundary

There is intentionally **no authentication in this frontend** — no login,
no admin dashboard, no fake auth. When you build the Django-admin side, keep it
fully separate from this public site.

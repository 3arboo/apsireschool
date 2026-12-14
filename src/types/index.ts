export type Locale = 'ar' | 'fr' | 'en';

export interface LocalizedText {
  ar: string;
  fr: string;
  en: string;
}

export interface LocalizedList {
  ar: string[];
  fr: string[];
  en: string[];
}

export type CourseStatus = 'open' | 'coming-soon' | 'closed';
export type LearningFormat = 'onsite' | 'online' | 'hybrid';
export type LevelKey = 'beginner' | 'intermediate' | 'advanced' | 'all';
export type GalleryCategoryKey =
  | 'classrooms'
  | 'teachers'
  | 'students'
  | 'workshops'
  | 'events'
  | 'activities';

export interface Category {
  id: string;
  slug: string;
  name: LocalizedText;
  description: LocalizedText;
  icon: string;
  image: string;
  sortOrder: number;
}

export interface Trainer {
  id: string;
  slug: string;
  name: LocalizedText;
  role: LocalizedText;
  bio: LocalizedText;
  specializations: LocalizedList;
  experienceYears: number;
  photo: string;
  isSample: boolean;
}

export interface Course {
  id: string;
  slug: string;
  title: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
  categoryId: string;
  image: string;
  status: CourseStatus;
  level: LevelKey;
  formats: LearningFormat[];
  /** Sample pricing text only — never presented as a real price. */
  priceNote: LocalizedText;
  durationWeeks: number;
  sessionsPerWeek: number;
  sessionDurationHours: number;
  schedule: LocalizedText;
  objectives: LocalizedList;
  modules: LocalizedList;
  audience: LocalizedText;
  certificate: LocalizedText;
  trainerId: string;
  isFeatured: boolean;
  isSample: boolean;
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  body: LocalizedList;
  image: string;
  publishedAt: string;
  tag: LocalizedText;
  isSample: boolean;
}

export interface GalleryItem {
  id: string;
  title: LocalizedText;
  category: GalleryCategoryKey;
  image: string;
  isSample: boolean;
}

export interface Testimonial {
  id: string;
  authorName: string;
  authorRole: LocalizedText;
  quote: LocalizedText;
  rating: number;
  isSample: boolean;
}

export interface Statistic {
  id: string;
  value: number;
  suffix: string;
  label: LocalizedText;
  isDemo: boolean;
}

export interface RegistrationPayload {
  fullName: string;
  phone: string;
  email?: string;
  age: number;
  courseSlug: string;
  format: LearningFormat;
  notes?: string;
}

export interface RegistrationReceipt {
  reference: string;
  submittedAt: string;
}

/** Normalized list response contract — mirrors the future Django REST API shape. */
export interface Paginated<T> {
  count: number;
  results: T[];
}

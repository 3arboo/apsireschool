import type { Category, Course, CourseStatus, Paginated } from '@/types';
import { categoriesData, coursesData } from '@/data/mockData';
import { USE_MOCK_API, request, simulateLatency, toPaginated } from './client';

export interface CourseQuery {
  search?: string;
  categoryId?: string;
  status?: CourseStatus;
}

export const coursesService = {
  async getAll(query?: CourseQuery): Promise<Paginated<Course>> {
    if (USE_MOCK_API) {
      await simulateLatency(300);
      let results = [...coursesData];
      if (query?.categoryId) {
        results = results.filter((c) => c.categoryId === query.categoryId);
      }
      if (query?.status) {
        results = results.filter((c) => c.status === query.status);
      }
      if (query?.search) {
        const needle = query.search.trim().toLowerCase();
        results = results.filter(
          (c) =>
            c.title.ar.toLowerCase().includes(needle) ||
            c.title.fr.toLowerCase().includes(needle) ||
            c.title.en.toLowerCase().includes(needle) ||
            c.summary.en.toLowerCase().includes(needle)
        );
      }
      return toPaginated(results);
    }
    const params = new URLSearchParams();
    if (query?.search) params.set('search', query.search);
    if (query?.categoryId) params.set('category', query.categoryId);
    if (query?.status) params.set('status', query.status);
    const qs = params.toString();
    return request<Paginated<Course>>(`/courses/${qs ? `?${qs}` : ''}`);
  },

  async getFeatured(limit = 6): Promise<Course[]> {
    if (USE_MOCK_API) {
      await simulateLatency(250);
      return coursesData.filter((c) => c.isFeatured).slice(0, limit);
    }
    const page = await request<Paginated<Course>>(`/courses/?featured=true&limit=${limit}`);
    return page.results;
  },

  async getBySlug(slug: string): Promise<Course | null> {
    if (USE_MOCK_API) {
      await simulateLatency(200);
      return coursesData.find((c) => c.slug === slug) ?? null;
    }
    return request<Course>(`/courses/${slug}/`);
  },

  async getRelated(course: Course, limit = 3): Promise<Course[]> {
    if (USE_MOCK_API) {
      await simulateLatency(150);
      return coursesData
        .filter((c) => c.id !== course.id && c.categoryId === course.categoryId)
        .slice(0, limit);
    }
    const page = await request<Paginated<Course>>(`/courses/${course.slug}/related/`);
    return page.results.slice(0, limit);
  },
};

export const categoriesService = {
  async getAll(): Promise<Category[]> {
    if (USE_MOCK_API) {
      await simulateLatency(150);
      return [...categoriesData].sort((a, b) => a.sortOrder - b.sortOrder);
    }
    return request<Category[]>('/categories/');
  },

  async getBySlug(slug: string): Promise<Category | null> {
    if (USE_MOCK_API) {
      await simulateLatency(100);
      return categoriesData.find((c) => c.slug === slug) ?? null;
    }
    return request<Category>(`/categories/${slug}/`);
  },
};

import type { NewsArticle, Paginated } from '@/types';
import { newsData } from '@/data/mockData';
import { USE_MOCK_API, request, simulateLatency, toPaginated } from './client';

export const newsService = {
  async getAll(): Promise<Paginated<NewsArticle>> {
    if (USE_MOCK_API) {
      await simulateLatency(250);
      return toPaginated(
        [...newsData].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
      );
    }
    return request<Paginated<NewsArticle>>('/news/');
  },

  async getLatest(limit = 3): Promise<NewsArticle[]> {
    if (USE_MOCK_API) {
      await simulateLatency(200);
      return [...newsData]
        .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
        .slice(0, limit);
    }
    const page = await request<Paginated<NewsArticle>>(`/news/?limit=${limit}`);
    return page.results;
  },

  async getBySlug(slug: string): Promise<NewsArticle | null> {
    if (USE_MOCK_API) {
      await simulateLatency(180);
      return newsData.find((n) => n.slug === slug) ?? null;
    }
    return request<NewsArticle>(`/news/${slug}/`);
  },
};

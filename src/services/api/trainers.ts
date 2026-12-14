import type { Paginated, Trainer } from '@/types';
import { trainersData } from '@/data/mockData';
import { USE_MOCK_API, request, simulateLatency, toPaginated } from './client';

export const trainersService = {
  async getAll(): Promise<Paginated<Trainer>> {
    if (USE_MOCK_API) {
      await simulateLatency(250);
      return toPaginated(trainersData);
    }
    return request<Paginated<Trainer>>('/trainers/');
  },

  async getBySlug(slug: string): Promise<Trainer | null> {
    if (USE_MOCK_API) {
      await simulateLatency(180);
      return trainersData.find((t) => t.slug === slug) ?? null;
    }
    return request<Trainer>(`/trainers/${slug}/`);
  },

  async getById(id: string): Promise<Trainer | null> {
    if (USE_MOCK_API) {
      await simulateLatency(100);
      return trainersData.find((t) => t.id === id) ?? null;
    }
    return request<Trainer>(`/trainers/${id}/`);
  },
};

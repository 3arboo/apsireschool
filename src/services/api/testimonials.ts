import type { Statistic, Testimonial } from '@/types';
import { statisticsData, testimonialsData } from '@/data/mockData';
import { USE_MOCK_API, request, simulateLatency } from './client';

export const testimonialsService = {
  async getAll(): Promise<Testimonial[]> {
    if (USE_MOCK_API) {
      await simulateLatency(200);
      return testimonialsData;
    }
    return request<Testimonial[]>('/testimonials/');
  },
};

export const statisticsService = {
  async getAll(): Promise<Statistic[]> {
    if (USE_MOCK_API) {
      await simulateLatency(150);
      return statisticsData;
    }
    return request<Statistic[]>('/statistics/');
  },
};

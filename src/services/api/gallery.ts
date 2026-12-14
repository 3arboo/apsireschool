import type { GalleryItem, GalleryCategoryKey } from '@/types';
import { galleryData } from '@/data/mockData';
import { USE_MOCK_API, request, simulateLatency } from './client';

export const galleryService = {
  async getAll(category?: GalleryCategoryKey): Promise<GalleryItem[]> {
    if (USE_MOCK_API) {
      await simulateLatency(250);
      return category ? galleryData.filter((g) => g.category === category) : galleryData;
    }
    const qs = category ? `?category=${category}` : '';
    return request<GalleryItem[]>(`/gallery/${qs}`);
  },
};

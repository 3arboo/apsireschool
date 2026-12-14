import type { Paginated, RegistrationPayload, RegistrationReceipt } from '@/types';
import { USE_MOCK_API, request, simulateLatency, toPaginated } from './client';

/**
 * Registration service.
 *
 * IMPORTANT: this is a MOCK implementation — no data leaves the browser and
 * nothing is persisted in a real database. Swap the body of `create` for a
 * real POST request once the Django API is available.
 */

export const registrationsService = {
  async create(payload: RegistrationPayload): Promise<RegistrationReceipt> {
    if (USE_MOCK_API) {
      await simulateLatency(900);
      // Simulate a rare transient failure so error UI is demonstrable.
      if (typeof window !== 'undefined' && window.localStorage.getItem('aspire-force-reg-error') === '1') {
        throw new Error('Mock registration failure');
      }
      return {
        reference: `ASP-DEMO-${Date.now().toString(36).toUpperCase()}`,
        submittedAt: new Date().toISOString(),
      };
    }

    return request<RegistrationReceipt>('/registrations/', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async list(): Promise<Paginated<RegistrationPayload>> {
    if (USE_MOCK_API) {
      await simulateLatency();
      return toPaginated<RegistrationPayload>([]);
    }
    return request<Paginated<RegistrationPayload>>('/registrations/');
  },
};

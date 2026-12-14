import type { Locale } from '@/types';

/**
 * Central API client for the future Django REST Framework backend.
 *
 * Configure VITE_API_BASE_URL in a `.env` file (see .env.example), e.g.:
 *   VITE_API_BASE_URL=http://127.0.0.1:8000/api/v1
 *
 * While the app runs on mock data, this client is only used to *simulate*
 * latency and errors so loading/error states are exercised exactly as they
 * will be with the real backend.
 */

export const API_BASE_URL: string =
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? 'http://127.0.0.1:8000/api/v1';

export const USE_MOCK_API: boolean =
  (import.meta.env.VITE_USE_MOCK_API as string | undefined) !== 'false';

export class ApiError extends Error {
  status: number;
  constructor(message: string, status = 0) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

/** Current UI language, injected by the services so the backend can localize. */
let activeLocale: Locale = 'ar';
export function setActiveLocale(locale: Locale) {
  activeLocale = locale;
}
export function getActiveLocale(): Locale {
  return activeLocale;
}

function buildHeaders(): HeadersInit {
  return {
    'Content-Type': 'application/json',
    'Accept-Language': activeLocale,
  };
}

/**
 * Real HTTP request helper — ready to use the moment the Django API is live.
 * Services currently bypass this while USE_MOCK_API is true.
 */
export async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: buildHeaders(),
    ...init,
  });

  if (!response.ok) {
    throw new ApiError(`Request failed: ${response.status}`, response.status);
  }

  return (await response.json()) as T;
}

/** Simulated network latency for mock services (exercises loading states). */
export function simulateLatency(ms = 350): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Small helper mirroring common DRF list responses. */
export function toPaginated<T>(results: T[]): { count: number; results: T[] } {
  return { count: results.length, results };
}

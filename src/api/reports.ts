import { apiClient } from './client';
import { Report } from '../types';

export interface ReportsResponse {
  success: boolean;
  data: Report[];
  total: number;
  page: number;
  limit: number;
}

export const reportsApi = {
  async list(params?: { parkId?: string; rideId?: string; type?: string; search?: string; page?: number; limit?: number }): Promise<ReportsResponse> {
    const query = new URLSearchParams();
    if (params?.parkId) query.set('parkId', params.parkId);
    if (params?.rideId) query.set('rideId', params.rideId);
    if (params?.type) query.set('type', params.type);
    if (params?.search) query.set('search', params.search);
    if (params?.page) query.set('page', String(params.page));
    if (params?.limit) query.set('limit', String(params.limit));
    const qs = query.toString();
    return apiClient.get<ReportsResponse>(`/reports${qs ? `?${qs}` : ''}`);
  },

  async get(id: string): Promise<{ success: boolean; data: Report }> {
    return apiClient.get(`/reports/${id}`);
  },

  async create(data: Partial<Report>): Promise<{ success: boolean; data: Report }> {
    return apiClient.post('/reports', data);
  },
};

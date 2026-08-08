import { apiClient } from './client';
import { Inspection } from '../types';

export interface InspectionsResponse {
  success: boolean;
  data: Inspection[];
  total: number;
  page: number;
  limit: number;
}

export const inspectionsApi = {
  async list(params?: { parkId?: string; rideId?: string; status?: string; search?: string; page?: number; limit?: number }): Promise<InspectionsResponse> {
    const query = new URLSearchParams();
    if (params?.parkId) query.set('parkId', params.parkId);
    if (params?.rideId) query.set('rideId', params.rideId);
    if (params?.status) query.set('status', params.status);
    if (params?.search) query.set('search', params.search);
    if (params?.page) query.set('page', String(params.page));
    if (params?.limit) query.set('limit', String(params.limit));
    const qs = query.toString();
    return apiClient.get<InspectionsResponse>(`/inspections${qs ? `?${qs}` : ''}`);
  },

  async get(id: string): Promise<{ success: boolean; data: Inspection }> {
    return apiClient.get(`/inspections/${id}`);
  },

  async create(data: Partial<Inspection>): Promise<{ success: boolean; data: Inspection }> {
    return apiClient.post('/inspections', data);
  },

  async update(id: string, data: Partial<Inspection>): Promise<{ success: boolean; data: Inspection }> {
    return apiClient.put(`/inspections/${id}`, data);
  },
};

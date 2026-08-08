import { apiClient } from './client';
import { Finding } from '../types';

export interface FindingsResponse {
  success: boolean;
  data: Finding[];
  total: number;
  page: number;
  limit: number;
}

export const findingsApi = {
  async list(params?: { parkId?: string; rideId?: string; inspectionId?: string; status?: string; severity?: string; search?: string; page?: number; limit?: number }): Promise<FindingsResponse> {
    const query = new URLSearchParams();
    if (params?.parkId) query.set('parkId', params.parkId);
    if (params?.rideId) query.set('rideId', params.rideId);
    if (params?.inspectionId) query.set('inspectionId', params.inspectionId);
    if (params?.status) query.set('status', params.status);
    if (params?.severity) query.set('severity', params.severity);
    if (params?.search) query.set('search', params.search);
    if (params?.page) query.set('page', String(params.page));
    if (params?.limit) query.set('limit', String(params.limit));
    const qs = query.toString();
    return apiClient.get<FindingsResponse>(`/findings${qs ? `?${qs}` : ''}`);
  },

  async get(id: string): Promise<{ success: boolean; data: Finding }> {
    return apiClient.get(`/findings/${id}`);
  },

  async create(data: Partial<Finding>): Promise<{ success: boolean; data: Finding }> {
    return apiClient.post('/findings', data);
  },

  async update(id: string, data: Partial<Finding>): Promise<{ success: boolean; data: Finding }> {
    return apiClient.put(`/findings/${id}`, data);
  },
};

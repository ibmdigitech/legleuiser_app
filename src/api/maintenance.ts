import { apiClient } from './client';
import { MaintenanceRecord } from '../types';

export interface MaintenanceResponse {
  success: boolean;
  data: MaintenanceRecord[];
  total: number;
  page: number;
  limit: number;
}

export const maintenanceApi = {
  async list(params?: { parkId?: string; rideId?: string; status?: string; type?: string; search?: string; page?: number; limit?: number }): Promise<MaintenanceResponse> {
    const query = new URLSearchParams();
    if (params?.parkId) query.set('parkId', params.parkId);
    if (params?.rideId) query.set('rideId', params.rideId);
    if (params?.status) query.set('status', params.status);
    if (params?.type) query.set('type', params.type);
    if (params?.search) query.set('search', params.search);
    if (params?.page) query.set('page', String(params.page));
    if (params?.limit) query.set('limit', String(params.limit));
    const qs = query.toString();
    return apiClient.get<MaintenanceResponse>(`/maintenance${qs ? `?${qs}` : ''}`);
  },

  async get(id: string): Promise<{ success: boolean; data: MaintenanceRecord }> {
    return apiClient.get(`/maintenance/${id}`);
  },

  async create(data: Partial<MaintenanceRecord>): Promise<{ success: boolean; data: MaintenanceRecord }> {
    return apiClient.post('/maintenance', data);
  },

  async update(id: string, data: Partial<MaintenanceRecord>): Promise<{ success: boolean; data: MaintenanceRecord }> {
    return apiClient.put(`/maintenance/${id}`, data);
  },
};

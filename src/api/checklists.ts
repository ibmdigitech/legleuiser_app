import { apiClient } from './client';
import { ChecklistTemplate } from '../types';

export interface ChecklistsResponse {
  success: boolean;
  data: ChecklistTemplate[];
  total: number;
  page: number;
  limit: number;
}

export const checklistsApi = {
  async list(params?: { status?: string; rideType?: string; search?: string; page?: number; limit?: number }): Promise<ChecklistsResponse> {
    const query = new URLSearchParams();
    if (params?.status) query.set('status', params.status);
    if (params?.rideType) query.set('rideType', params.rideType);
    if (params?.search) query.set('search', params.search);
    if (params?.page) query.set('page', String(params.page));
    if (params?.limit) query.set('limit', String(params.limit));
    const qs = query.toString();
    return apiClient.get<ChecklistsResponse>(`/checklists${qs ? `?${qs}` : ''}`);
  },

  async get(id: string): Promise<{ success: boolean; data: ChecklistTemplate }> {
    return apiClient.get(`/checklists/${id}`);
  },

  async create(data: Partial<ChecklistTemplate>): Promise<{ success: boolean; data: ChecklistTemplate }> {
    return apiClient.post('/checklists', data);
  },

  async update(id: string, data: Partial<ChecklistTemplate>): Promise<{ success: boolean; data: ChecklistTemplate }> {
    return apiClient.put(`/checklists/${id}`, data);
  },
};

import { apiClient } from './client';
import { AmusementPark } from '../types';

export interface ParksResponse {
  success: boolean;
  data: AmusementPark[];
  total: number;
  page: number;
  limit: number;
}

export const parksApi = {
  async list(params?: { status?: string; search?: string; page?: number; limit?: number }): Promise<ParksResponse> {
    const query = new URLSearchParams();
    if (params?.status) query.set('status', params.status);
    if (params?.search) query.set('search', params.search);
    if (params?.page) query.set('page', String(params.page));
    if (params?.limit) query.set('limit', String(params.limit));
    const qs = query.toString();
    return apiClient.get<ParksResponse>(`/parks${qs ? `?${qs}` : ''}`);
  },

  async get(id: string): Promise<{ success: boolean; data: AmusementPark }> {
    return apiClient.get(`/parks/${id}`);
  },

  async create(data: Partial<AmusementPark>): Promise<{ success: boolean; data: AmusementPark }> {
    return apiClient.post('/parks', data);
  },

  async update(id: string, data: Partial<AmusementPark>): Promise<{ success: boolean; data: AmusementPark }> {
    return apiClient.put(`/parks/${id}`, data);
  },

  async remove(id: string): Promise<{ success: boolean; message: string }> {
    return apiClient.delete(`/parks/${id}`);
  },
};

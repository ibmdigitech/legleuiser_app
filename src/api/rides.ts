import { apiClient } from './client';
import { Ride } from '../types';

export interface RidesResponse {
  success: boolean;
  data: Ride[];
  total: number;
  page: number;
  limit: number;
}

export const ridesApi = {
  async list(params?: { parkId?: string; status?: string; category?: string; search?: string; page?: number; limit?: number }): Promise<RidesResponse> {
    const query = new URLSearchParams();
    if (params?.parkId) query.set('parkId', params.parkId);
    if (params?.status) query.set('status', params.status);
    if (params?.category) query.set('category', params.category);
    if (params?.search) query.set('search', params.search);
    if (params?.page) query.set('page', String(params.page));
    if (params?.limit) query.set('limit', String(params.limit));
    const qs = query.toString();
    return apiClient.get<RidesResponse>(`/rides${qs ? `?${qs}` : ''}`);
  },

  async get(id: string): Promise<{ success: boolean; data: Ride }> {
    return apiClient.get(`/rides/${id}`);
  },

  async create(data: Partial<Ride>): Promise<{ success: boolean; data: Ride }> {
    return apiClient.post('/rides', data);
  },

  async update(id: string, data: Partial<Ride>): Promise<{ success: boolean; data: Ride }> {
    return apiClient.put(`/rides/${id}`, data);
  },

  async remove(id: string): Promise<{ success: boolean; message: string }> {
    return apiClient.delete(`/rides/${id}`);
  },
};

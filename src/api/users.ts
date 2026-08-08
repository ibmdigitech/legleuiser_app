import { apiClient } from './client';
import { User } from '../types';

export interface UsersResponse {
  success: boolean;
  data: User[];
  total: number;
  page: number;
  limit: number;
}

export const usersApi = {
  async list(params?: { role?: string; status?: string; search?: string; page?: number; limit?: number }): Promise<UsersResponse> {
    const query = new URLSearchParams();
    if (params?.role) query.set('role', params.role);
    if (params?.status) query.set('status', params.status);
    if (params?.search) query.set('search', params.search);
    if (params?.page) query.set('page', String(params.page));
    if (params?.limit) query.set('limit', String(params.limit));
    const qs = query.toString();
    return apiClient.get<UsersResponse>(`/users${qs ? `?${qs}` : ''}`);
  },

  async get(id: string): Promise<{ success: boolean; data: User }> {
    return apiClient.get(`/users/${id}`);
  },

  async create(data: Partial<User>): Promise<{ success: boolean; data: User }> {
    return apiClient.post('/users', data);
  },

  async update(id: string, data: Partial<User>): Promise<{ success: boolean; data: User }> {
    return apiClient.put(`/users/${id}`, data);
  },
};

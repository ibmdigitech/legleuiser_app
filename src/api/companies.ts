import { apiClient } from './client';
import { Company } from '../types';

export interface CompaniesResponse {
  success: boolean;
  data: Company[];
  total: number;
  page: number;
  limit: number;
}

export const companiesApi = {
  async list(params?: { search?: string; page?: number; limit?: number }): Promise<CompaniesResponse> {
    const query = new URLSearchParams();
    if (params?.search) query.set('search', params.search);
    if (params?.page) query.set('page', String(params.page));
    if (params?.limit) query.set('limit', String(params.limit));
    const qs = query.toString();
    return apiClient.get<CompaniesResponse>(`/companies${qs ? `?${qs}` : ''}`);
  },
};

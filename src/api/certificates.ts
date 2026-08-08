import { apiClient } from './client';
import { Certificate } from '../types';

export interface CertificatesResponse {
  success: boolean;
  data: Certificate[];
  total: number;
  page: number;
  limit: number;
}

export const certificatesApi = {
  async list(params?: { parkId?: string; rideId?: string; inspectionId?: string; status?: string; search?: string; page?: number; limit?: number }): Promise<CertificatesResponse> {
    const query = new URLSearchParams();
    if (params?.parkId) query.set('parkId', params.parkId);
    if (params?.rideId) query.set('rideId', params.rideId);
    if (params?.inspectionId) query.set('inspectionId', params.inspectionId);
    if (params?.status) query.set('status', params.status);
    if (params?.search) query.set('search', params.search);
    if (params?.page) query.set('page', String(params.page));
    if (params?.limit) query.set('limit', String(params.limit));
    const qs = query.toString();
    return apiClient.get<CertificatesResponse>(`/certificates${qs ? `?${qs}` : ''}`);
  },

  async get(id: string): Promise<{ success: boolean; data: Certificate }> {
    return apiClient.get(`/certificates/${id}`);
  },

  async create(data: Partial<Certificate>): Promise<{ success: boolean; data: Certificate }> {
    return apiClient.post('/certificates', data);
  },
};

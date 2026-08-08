import { apiClient } from './client';
import { WorkOrder } from '../types';

export interface WorkOrdersResponse {
  success: boolean;
  data: WorkOrder[];
  total: number;
  page: number;
  limit: number;
}

export const workOrdersApi = {
  async list(params?: { parkId?: string; rideId?: string; status?: string; priority?: string; search?: string; page?: number; limit?: number }): Promise<WorkOrdersResponse> {
    const query = new URLSearchParams();
    if (params?.parkId) query.set('parkId', params.parkId);
    if (params?.rideId) query.set('rideId', params.rideId);
    if (params?.status) query.set('status', params.status);
    if (params?.priority) query.set('priority', params.priority);
    if (params?.search) query.set('search', params.search);
    if (params?.page) query.set('page', String(params.page));
    if (params?.limit) query.set('limit', String(params.limit));
    const qs = query.toString();
    return apiClient.get<WorkOrdersResponse>(`/work-orders${qs ? `?${qs}` : ''}`);
  },

  async get(id: string): Promise<{ success: boolean; data: WorkOrder }> {
    return apiClient.get(`/work-orders/${id}`);
  },

  async create(data: Partial<WorkOrder>): Promise<{ success: boolean; data: WorkOrder }> {
    return apiClient.post('/work-orders', data);
  },

  async update(id: string, data: Partial<WorkOrder>): Promise<{ success: boolean; data: WorkOrder }> {
    return apiClient.put(`/work-orders/${id}`, data);
  },
};

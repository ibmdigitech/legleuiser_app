import { apiClient } from './client';
import { Notification } from '../types';

export interface NotificationsResponse {
  success: boolean;
  data: Notification[];
  total: number;
  page: number;
  limit: number;
}

export const notificationsApi = {
  async list(params?: { read?: string; type?: string; page?: number; limit?: number }): Promise<NotificationsResponse> {
    const query = new URLSearchParams();
    if (params?.read) query.set('read', params.read);
    if (params?.type) query.set('type', params.type);
    if (params?.page) query.set('page', String(params.page));
    if (params?.limit) query.set('limit', String(params.limit));
    const qs = query.toString();
    return apiClient.get<NotificationsResponse>(`/notifications${qs ? `?${qs}` : ''}`);
  },

  async markRead(id: string): Promise<{ success: boolean; data: Notification }> {
    return apiClient.patch(`/notifications/${id}/read`);
  },

  async markAllRead(): Promise<{ success: boolean; message: string }> {
    return apiClient.patch('/notifications/read-all');
  },
};

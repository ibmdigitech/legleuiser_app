import { apiClient } from './client';
import { AuditLog } from '../types';

export interface AuditLogsResponse {
  success: boolean;
  data: AuditLog[];
  total: number;
  page: number;
  limit: number;
}

export const auditLogsApi = {
  async list(params?: { action?: string; entity?: string; search?: string; page?: number; limit?: number }): Promise<AuditLogsResponse> {
    const query = new URLSearchParams();
    if (params?.action) query.set('action', params.action);
    if (params?.entity) query.set('entity', params.entity);
    if (params?.search) query.set('search', params.search);
    if (params?.page) query.set('page', String(params.page));
    if (params?.limit) query.set('limit', String(params.limit));
    const qs = query.toString();
    return apiClient.get<AuditLogsResponse>(`/audit-logs${qs ? `?${qs}` : ''}`);
  },
};

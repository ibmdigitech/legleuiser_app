import { apiClient } from './client';

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: string;
  companyId: string;
  avatar?: string;
  assignedParkIds: string[];
  assignedRideIds?: string[];
  specialization?: string;
  certifications?: string[];
  phone?: string;
  employeeId?: string;
  status: string;
  lastLogin?: string;
  createdAt: string;
  updatedAt: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
  companyName: string;
  role?: string;
}

export interface AuthResponse {
  success: boolean;
  user?: AuthUser;
  token?: string;
  message?: string;
}

export const authApi = {
  async login(data: LoginRequest): Promise<AuthResponse> {
    return apiClient.post<AuthResponse>('/auth/login', data);
  },

  async logout(): Promise<{ success: boolean; message: string }> {
    return apiClient.post('/auth/logout');
  },

  async me(): Promise<{ success: boolean; user: AuthUser }> {
    return apiClient.get<{ success: boolean; user: AuthUser }>('/auth/me');
  },

  async register(data: RegisterRequest): Promise<AuthResponse> {
    return apiClient.post<AuthResponse>('/auth/register', data);
  },
};

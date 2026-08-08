import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AuthContextType, AuthUser } from '../types';
import { authApi } from '../api/auth';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      try {
        const response = await authApi.me();
        if (response.success && response.user) {
          setUser(response.user);
        }
      } catch {
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const response = await authApi.login({ email, password });
      if (response.success && response.user) {
        setUser(response.user);
        return { success: true };
      }
      return { success: false, error: response.message || 'Login failed' };
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : 'Login failed' };
    }
  };

  const logout = async (): Promise<void> => {
    try {
      await authApi.logout();
    } catch {
      // ignore logout errors
    } finally {
      setUser(null);
    }
  };

  const hasPermission = (_action: string): boolean => {
    if (!user) return false;
    const permissions: Record<string, string[]> = {
      ADMIN: ['submit_inspection', 'approve_inspection', 'manage_rides', 'view_financials', 'download_client_pdf'],
      SUPERVISOR: ['submit_inspection', 'approve_inspection', 'download_client_pdf'],
      ENGINEER: ['submit_inspection', 'download_client_pdf'],
      CLIENT: ['download_client_pdf'],
    };
    return permissions[user.role]?.includes(_action) ?? false;
  };

  const switchRole = (newRole: string) => {
    if (!user) return;
    setUser({ ...user, role: newRole });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
        hasPermission,
        switchRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

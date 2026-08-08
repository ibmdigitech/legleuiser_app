import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, UserRole } from '../types';
import { mockUsers, mockCompanies } from '../data/mockData';
import { checkPermission } from '../utils/security';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  hasPermission: (action: string) => boolean;
  switchRole: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('leg_auth_user');
    if (saved) {
      try {
        setUser(JSON.parse(saved));
      } catch {
        localStorage.removeItem('leg_auth_user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 800));

    const found = mockUsers.find(u => u.email === email);
    if (!found) {
      setIsLoading(false);
      return { success: false, error: 'Invalid email or password' };
    }

    const company = mockCompanies.find(c => c.id === 'comp-1');
    const loggedInUser: User = {
      ...found,
      companyId: company?.id || 'comp-1',
      companyName: company?.name || 'Universal Thrills Enterprise',
      status: 'active',
      lastLogin: new Date().toISOString(),
      createdAt: '2025-01-01',
    };

    setUser(loggedInUser);
    localStorage.setItem('leg_auth_user', JSON.stringify(loggedInUser));
    setIsLoading(false);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('leg_auth_user');
  };

  const hasPermission = (action: string): boolean => {
    if (!user) return false;
    return checkPermission(user.role, action as any);
  };

  const switchRole = (role: UserRole) => {
    if (!user) return;
    const updated = { ...user, role };
    setUser(updated);
    localStorage.setItem('leg_auth_user', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, logout, hasPermission, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

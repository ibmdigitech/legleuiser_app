import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, UserRole, PermissionAction } from '../types';
import { mockUsers } from '../data/mockData';
import { checkPermission } from '../utils/security';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (_email: string, _password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  hasPermission: (_action: PermissionAction) => boolean;
  switchRole: (_role: UserRole) => void;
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

  const login = async (_email: string, _password: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 800));

    const found = mockUsers.find(u => u.email === _email);
    if (!found) {
      setIsLoading(false);
      return { success: false, error: 'Invalid email or password' };
    }

    const loggedInUser: User = {
      ...found,
      status: 'active',
      lastLogin: new Date().toISOString(),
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

  const hasPermission = (action: PermissionAction): boolean => {
    if (!user) return false;
    return checkPermission(user.role, action);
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

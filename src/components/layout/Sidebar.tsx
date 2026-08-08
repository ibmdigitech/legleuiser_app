import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';
import {
  LayoutDashboard,
  ClipboardList,
  AlertTriangle,
  Wrench,
  MapPin,
  Building2,
  FerrisWheel,
  FileText,
  Users,
  ShieldCheck,
  BarChart3,
  Bell,
  Search,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  X,
  Plus,
} from 'lucide-react';

interface NavItem {
  path: string;
  label: string;
  icon: React.ElementType;
  roles: UserRole[];
  badge?: string;
}

const navItems: NavItem[] = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['admin', 'supervisor', 'engineer', 'client'] },
  { path: '/inspections', label: 'Inspections', icon: ClipboardList, roles: ['admin', 'supervisor', 'engineer'] },
  { path: '/findings', label: 'Findings', icon: AlertTriangle, roles: ['admin', 'supervisor', 'engineer'] },
  { path: '/work-orders', label: 'Work Orders', icon: Wrench, roles: ['admin', 'supervisor'] },
  { path: '/maintenance', label: 'Maintenance', icon: Wrench, roles: ['admin', 'supervisor'] },
  { path: '/map', label: 'Asset Map', icon: MapPin, roles: ['admin', 'supervisor', 'engineer'] },
  { path: '/parks', label: 'Parks', icon: Building2, roles: ['admin'] },
  { path: '/rides', label: 'Rides', icon: FerrisWheel, roles: ['admin', 'supervisor'] },
  { path: '/checklists', label: 'Checklists', icon: FileText, roles: ['admin', 'supervisor'] },
  { path: '/engineers', label: 'Engineers', icon: Users, roles: ['admin', 'supervisor'] },
  { path: '/clients', label: 'Clients', icon: ShieldCheck, roles: ['admin'] },
  { path: '/reports', label: 'Reports', icon: BarChart3, roles: ['admin', 'supervisor', 'client'] },
  { path: '/analytics', label: 'Analytics', icon: BarChart3, roles: ['admin'] },
  { path: '/notifications', label: 'Notifications', icon: Bell, roles: ['admin', 'supervisor', 'engineer', 'client'] },
  { path: '/audit-logs', label: 'Audit Logs', icon: Search, roles: ['admin'] },
  { path: '/settings', label: 'Settings', icon: Settings, roles: ['admin'] },
];

export const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const { sidebarCollapsed, setSidebarCollapsed, selectedPark, setShowCreateWorkOrderModal } = useApp();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const role = (user?.role || 'engineer') as 'admin' | 'supervisor' | 'engineer' | 'client';
  const filteredItems = navItems.filter(item => item.roles.includes(role));

  const handleNavigate = (path: string) => {
    navigate(path);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-screen bg-primary-950 text-white transition-all duration-300 flex flex-col
          ${sidebarCollapsed ? 'w-[72px]' : 'w-[260px]'}
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-primary-900">
          {!sidebarCollapsed && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-secondary-500 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-extrabold text-sm">LEG Inspect</span>
                <span className="text-secondary-400 text-sm ml-1">Pro</span>
              </div>
            </div>
          )}
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="hidden lg:flex p-1.5 rounded-lg hover:bg-primary-900 text-slate-400 hover:text-white transition-colors"
          >
            {sidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-1.5 rounded-lg hover:bg-primary-900 text-slate-400"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Park Selector */}
        {!sidebarCollapsed && (
          <div className="px-3 py-3 border-b border-primary-900">
            <div className="bg-primary-900/50 rounded-xl p-2.5">
              <p className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold mb-1">Active Park</p>
              <p className="text-xs font-semibold text-white truncate">{selectedPark?.name || 'Select Park'}</p>
              <p className="text-[10px] text-slate-400 truncate">{selectedPark?.location || ''}</p>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 min-h-0 overflow-y-auto py-3 px-2 space-y-1 scroll-smooth scrollbar-thin scrollbar-thumb-primary-900/40 scrollbar-track-transparent">
          {filteredItems.map(item => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => handleNavigate(item.path)}
                className={`
                  w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors
                  ${isActive
                    ? 'bg-secondary-500 text-white shadow-lg shadow-secondary-500/25'
                    : 'text-slate-300 hover:bg-primary-900 hover:text-white'
                  }
                  ${sidebarCollapsed ? 'justify-center px-2' : ''}
                `}
                title={sidebarCollapsed ? item.label : undefined}
              >
                <Icon className="w-5 h-5 shrink-0" />
                {!sidebarCollapsed && (
                  <span className="truncate">{item.label}</span>
                )}
              </button>
            );
          })}
        </nav>

        {/* User Section */}
        <div className="p-3 border-t border-primary-900">
          {!sidebarCollapsed && user && (
            <div className="bg-primary-900/50 rounded-xl p-3 mb-2">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-secondary-500/20 flex items-center justify-center text-secondary-400 font-bold text-sm">
                  {user.name.split(' ').map((n: string) => n[0]).join('')}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{user.name}</p>
                  <p className="text-[11px] text-slate-400 capitalize">{user.role}</p>
                </div>
              </div>
            </div>
          )}
          <div className="flex items-center gap-1">
            <button
              onClick={() => handleNavigate('/settings')}
              className={`
                flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-medium
                text-slate-400 hover:text-white hover:bg-primary-900 transition-colors
                ${sidebarCollapsed ? 'px-2' : ''}
              `}
              title="Settings"
            >
              <Settings className="w-4 h-4" />
              {!sidebarCollapsed && <span>Settings</span>}
            </button>
            <button
              onClick={logout}
              className={`
                flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-medium
                text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors
                ${sidebarCollapsed ? 'px-2' : ''}
              `}
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
              {!sidebarCollapsed && <span>Logout</span>}
            </button>
          </div>

          {!sidebarCollapsed && (
            <button
              onClick={() => setShowCreateWorkOrderModal(true)}
              className="w-full mt-3 flex items-center justify-center gap-2 py-2.5 rounded-[10px] text-xs uppercase tracking-wide bg-teal-600 text-white hover:bg-teal-700 transition-colors shadow-sm"
            >
              <Plus className="w-4 h-4" />
              New Work Order
            </button>
          )}
        </div>
      </aside>
    </>
  );
};

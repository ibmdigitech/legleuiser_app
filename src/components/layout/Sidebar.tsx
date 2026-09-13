import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';
import {
  LayoutDashboard, ClipboardList, Briefcase, CalendarClock,
  GraduationCap, FileBadge, Users, Wrench, UsersRound,
  Hammer, FileText, ScanSearch, Receipt, CreditCard,
  Building, Truck, BarChart3, TrendingUp, Search,
  Bell, Settings, HelpCircle, LogOut, ChevronLeft,
  ChevronRight, X, ShieldCheck
} from 'lucide-react';

interface NavItem {
  path: string;
  label: string;
  icon: React.ElementType;
  roles: UserRole[];
  badge?: string | number;
}

interface NavGroup {
  group: string;
  items: NavItem[];
}

const navConfig: NavGroup[] = [
  {
    group: 'MAIN',
    items: [
      { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['admin', 'supervisor', 'engineer', 'client'] },
      { path: '/jobs', label: 'Jobs', icon: Briefcase, roles: ['admin', 'supervisor'] },
      { path: '/schedule', label: 'Scheduled Work', icon: CalendarClock, roles: ['admin', 'supervisor', 'engineer'] },
      { path: '/inspections', label: 'Inspections', icon: ClipboardList, roles: ['admin', 'supervisor', 'engineer', 'client'] },
      { path: '/training', label: 'Training', icon: GraduationCap, roles: ['admin', 'engineer'] },
      { path: '/certificates', label: 'Certificates', icon: FileBadge, roles: ['admin', 'supervisor', 'client'] },
      { path: '/clients', label: 'Clients', icon: Users, roles: ['admin'] },
    ]
  },
  {
    group: 'OPERATIONS',
    items: [
      { path: '/work-orders', label: 'Work Orders', icon: Wrench, roles: ['admin', 'supervisor'] },
      { path: '/engineers', label: 'Engineers', icon: UsersRound, roles: ['admin', 'supervisor'] },
      { path: '/teams', label: 'Teams', icon: Users, roles: ['admin', 'supervisor'] },
      { path: '/equipment', label: 'Equipment', icon: Hammer, roles: ['admin', 'supervisor', 'engineer'] },
      { path: '/checklists', label: 'Checklist Templates', icon: FileText, roles: ['admin'] },
      { path: '/ai-studio', label: 'AI Defect Detection', icon: ScanSearch, roles: ['admin', 'engineer'] },
    ]
  },
  {
    group: 'BUSINESS',
    items: [
      { path: '/quotations', label: 'Quotations', icon: FileText, roles: ['admin'] },
      { path: '/invoices', label: 'Invoices', icon: Receipt, roles: ['admin', 'client'] },
      { path: '/payments', label: 'Payments', icon: CreditCard, roles: ['admin', 'client'] },
      { path: '/accounts', label: 'Accounts', icon: Building, roles: ['admin'] },
      { path: '/delivery', label: 'Delivery', icon: Truck, roles: ['admin', 'supervisor'] },
    ]
  },
  {
    group: 'REPORTING',
    items: [
      { path: '/reports', label: 'Reports', icon: BarChart3, roles: ['admin', 'supervisor', 'client'] },
      { path: '/analytics', label: 'Analytics', icon: TrendingUp, roles: ['admin', 'supervisor'] },
      { path: '/productivity', label: 'Productivity', icon: TrendingUp, roles: ['admin', 'supervisor'] },
      { path: '/audit-logs', label: 'Audit Logs', icon: Search, roles: ['admin'] },
    ]
  },
  {
    group: 'SYSTEM',
    items: [
      { path: '/notifications', label: 'Notifications', icon: Bell, roles: ['admin', 'supervisor', 'engineer', 'client'], badge: 3 },
      { path: '/settings', label: 'Settings', icon: Settings, roles: ['admin', 'supervisor', 'engineer', 'client'] },
      { path: '/support', label: 'Help & Support', icon: HelpCircle, roles: ['admin', 'supervisor', 'engineer', 'client'] },
    ]
  }
];

export const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const { sidebarCollapsed, setSidebarCollapsed } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const role = (user?.role || 'engineer') as UserRole;

  const handleNavigate = (path: string) => {
    navigate(path);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-leg-slate-900/50 z-40 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-screen bg-leg-navy text-white transition-all duration-300 flex flex-col shadow-xl
          ${sidebarCollapsed ? 'w-[72px]' : 'w-[260px]'}
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Header / Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-leg-blue-dark shrink-0">
          {!sidebarCollapsed && (
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="w-8 h-8 rounded bg-leg-teal flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-[15px] leading-tight tracking-wide">LEG INSPECT</span>
                <span className="text-leg-teal text-[11px] font-bold tracking-widest">PRO</span>
              </div>
            </div>
          )}
          {sidebarCollapsed && (
             <div className="w-full flex justify-center">
               <div className="w-8 h-8 rounded bg-leg-teal flex items-center justify-center shrink-0 cursor-pointer" onClick={() => setSidebarCollapsed(false)}>
                 <ShieldCheck className="w-5 h-5 text-white" />
               </div>
             </div>
          )}
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="hidden lg:flex p-1 rounded hover:bg-leg-blue-dark text-leg-slate-200 transition-colors"
          >
            {sidebarCollapsed ? null : <ChevronLeft className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-1 rounded hover:bg-leg-blue-dark text-leg-slate-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Area */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-6 scrollbar-thin">
          {navConfig.map((group, groupIndex) => {
            const groupItems = group.items.filter(item => item.roles.includes(role));
            
            if (groupItems.length === 0) return null;

            return (
              <div key={groupIndex} className="flex flex-col gap-1">
                {!sidebarCollapsed && (
                  <h3 className="px-3 text-[10px] font-bold tracking-wider text-leg-slate-400 mb-1">
                    {group.group}
                  </h3>
                )}
                {groupItems.map(item => {
                  const Icon = item.icon;
                  const isActive = location.pathname.startsWith(item.path);
                  return (
                    <button
                      key={item.path}
                      onClick={() => handleNavigate(item.path)}
                      className={`
                        w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group relative
                        ${isActive
                          ? 'bg-leg-teal text-white shadow-md'
                          : 'text-leg-slate-200 hover:bg-leg-blue-dark hover:text-white'
                        }
                        ${sidebarCollapsed ? 'justify-center' : ''}
                      `}
                      title={sidebarCollapsed ? item.label : undefined}
                    >
                      <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-white' : 'text-leg-slate-400 group-hover:text-white'}`} />
                      
                      {!sidebarCollapsed && (
                        <div className="flex-1 flex items-center justify-between truncate">
                          <span className="truncate">{item.label}</span>
                          {item.badge && (
                            <span className="bg-leg-danger text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                              {item.badge}
                            </span>
                          )}
                        </div>
                      )}

                      {/* Tooltip for collapsed state */}
                      {sidebarCollapsed && (
                        <div className="absolute left-14 bg-leg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50 pointer-events-none">
                          {item.label}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </nav>

        {/* User Profile / Logout */}
        <div className="p-3 border-t border-leg-blue-dark shrink-0">
          <button
            onClick={logout}
            className={`
              w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all
              text-leg-slate-200 hover:bg-leg-blue-dark hover:text-white group
              ${sidebarCollapsed ? 'justify-center' : ''}
            `}
            title={sidebarCollapsed ? "Logout" : undefined}
          >
            <LogOut className="w-5 h-5 shrink-0 text-leg-slate-400 group-hover:text-white" />
            {!sidebarCollapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
};

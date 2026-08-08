import React from 'react';
import { useApp } from '../../context/AppContext';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { ActiveView } from '../../types';

interface AppShellProps {
  children: React.ReactNode;
  currentView: ActiveView;
}

export const AppShell: React.FC<AppShellProps> = ({ children, currentView }) => {
  const { sidebarCollapsed } = useApp();

  const getPageTitle = (view: ActiveView): string => {
    const titles: Record<ActiveView, string> = {
      dashboard: 'Dashboard',
      inspections: 'Inspections',
      findings: 'Findings',
      work_orders: 'Work Orders',
      maintenance: 'Maintenance',
      map: 'Asset Map',
      parks: 'Park Management',
      rides: 'Ride Management',
      ride_profile: 'Ride Profile',
      checklists: 'Checklist Templates',
      engineers: 'Engineer Management',
      clients: 'Client Management',
      reports: 'Reports',
      analytics: 'Analytics',
      notifications: 'Notifications',
      audit_logs: 'Audit Logs',
      settings: 'Settings',
      landing: 'Welcome',
      ai_studio: 'AI Studio',
      admin: 'Admin',
      engineer: 'Engineer',
      supervisor: 'Supervisor',
      client: 'Client',
    };
    return titles[view] || 'Dashboard';
  };

  const getBreadcrumbs = (view: ActiveView): { label: string; href?: string }[] => {
    return [
      { label: 'Home', href: '/dashboard' },
      { label: getPageTitle(view) },
    ];
  };

  return (
    <div className="h-screen overflow-hidden bg-dark-50 flex">
      <Sidebar />
      <div
        className={`
          flex-1 flex flex-col min-h-0 transition-all duration-300
          ${sidebarCollapsed ? 'lg:ml-[72px]' : 'lg:ml-[260px]'}
        `}
      >
        <TopBar />

        {/* Main Content */}
        <main className="flex-1 min-h-0 flex flex-col overflow-hidden">
          {/* Breadcrumbs */}
          <nav className="flex-shrink-0 flex items-center gap-2 text-sm text-slate-500 mb-4 px-4 lg:px-6 pt-4">
            {getBreadcrumbs(currentView).map((crumb, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <span className="text-slate-300">/</span>}
                <span className={idx === getBreadcrumbs(currentView).length - 1 ? 'text-slate-900 font-medium' : ''}>
                  {crumb.label}
                </span>
              </React.Fragment>
            ))}
          </nav>

          {/* Page Title */}
          <div className="flex-shrink-0 mb-2 px-4 lg:px-6">
            <h1 className="text-xl text-slate-900">{getPageTitle(currentView)}</h1>
          </div>

          {/* Content */}
          <div className="flex-1 min-h-0 overflow-y-auto px-4 lg:px-6 pb-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

import React from 'react';
import { useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const { sidebarCollapsed } = useApp();

  const getPageTitle = (path: string): string => {
    const titles: Record<string, string> = {
      '/dashboard': 'Dashboard',
      '/inspections': 'Inspections',
      '/findings': 'Findings',
      '/work-orders': 'Work Orders',
      '/maintenance': 'Maintenance',
      '/map': 'Asset Map',
      '/parks': 'Park Management',
      '/rides': 'Ride Management',
      '/ride-profile': 'Ride Profile',
      '/checklists': 'Checklist Templates',
      '/engineers': 'Engineer Management',
      '/clients': 'Client Management',
      '/reports': 'Reports',
      '/analytics': 'Analytics',
      '/notifications': 'Notifications',
      '/audit-logs': 'Audit Logs',
      '/settings': 'Settings',
      '/landing': 'Welcome',
      '/ai-studio': 'AI Studio',
    };
    return titles[path] || 'Dashboard';
  };

  const getBreadcrumbs = (path: string): { label: string; href?: string }[] => {
    return [
      { label: 'Home', href: '/dashboard' },
      { label: getPageTitle(path) },
    ];
  };

  return (
    <div className="h-screen overflow-hidden bg-white flex">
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
            {getBreadcrumbs(location.pathname).map((crumb, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <span className="text-slate-300">/</span>}
                <span className={idx === getBreadcrumbs(location.pathname).length - 1 ? 'text-slate-900 font-medium' : ''}>
                  {crumb.label}
                </span>
              </React.Fragment>
            ))}
          </nav>

          {/* Page Title */}
          <div className="flex-shrink-0 mb-2 px-4 lg:px-6">
            <h1 className="text-xl text-slate-900">{getPageTitle(location.pathname)}</h1>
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

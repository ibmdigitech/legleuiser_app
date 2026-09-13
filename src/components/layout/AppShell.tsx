import React from 'react';
import { useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const { sidebarCollapsed } = useApp();

  return (
    <div className="h-screen overflow-hidden bg-leg-slate-50 flex">
      <Sidebar />
      <div
        className={`
          flex-1 flex flex-col min-h-0 transition-all duration-300
          ${sidebarCollapsed ? 'lg:ml-[72px]' : 'lg:ml-[260px]'}
        `}
      >
        <TopBar />

        {/* Main Content Area */}
        <main className="flex-1 min-h-0 overflow-y-auto bg-leg-slate-50">
          <div className="p-4 lg:p-6 lg:max-w-screen-2xl mx-auto h-full flex flex-col">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

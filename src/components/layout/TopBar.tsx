import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import {
  Menu,
  Search,
  Bell,
  Sun,
  Moon,
  Wifi,
  WifiOff,
  RefreshCw,
  ChevronDown,
  Settings,
  LogOut,
  HelpCircle,
} from 'lucide-react';

export const TopBar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { setSidebarCollapsed, sidebarCollapsed, setGlobalSearchOpen, isOfflineMode, setIsOfflineMode, offlineQueueCount, triggerSyncOfflineQueue, darkMode, setDarkMode } = useApp();
  const { user, logout } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);

  // Helper to format breadcrumb from pathname
  const pathName = location.pathname.substring(1);
  const pageTitle = pathName ? pathName.charAt(0).toUpperCase() + pathName.slice(1) : 'Dashboard';

  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-leg-slate-200 h-16 shadow-sm">
      <div className="flex items-center justify-between h-full px-4 lg:px-6">
        
        {/* Left: Menu & Breadcrumbs */}
        <div className="flex items-center gap-4 flex-1">
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="p-2 rounded-lg hover:bg-leg-slate-50 text-leg-slate-500 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="hidden sm:flex items-center text-sm">
            <span className="text-leg-slate-500 font-medium">LEG Inspect Pro</span>
            <span className="mx-2 text-leg-slate-400">/</span>
            <span className="font-semibold text-leg-navy">{pageTitle}</span>
          </div>
        </div>

        {/* Center: Global Search */}
        <div className="flex-1 max-w-xl hidden md:flex justify-center">
          <button
            onClick={() => setGlobalSearchOpen(true)}
            className="w-full flex items-center gap-3 px-4 py-2 rounded-lg bg-leg-slate-50 border border-leg-slate-200 hover:border-leg-teal hover:bg-white text-leg-slate-500 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-leg-teal/20"
          >
            <Search className="w-4 h-4 text-leg-slate-400" />
            <span className="flex-1 text-left">Search jobs, certificates, clients...</span>
            <kbd className="hidden lg:inline-flex items-center gap-1 text-[10px] bg-white px-1.5 py-0.5 rounded border border-leg-slate-200 font-mono text-leg-slate-400 font-medium shadow-sm">
              <span className="text-xs">⌘</span> K
            </kbd>
          </button>
        </div>

        {/* Right: Actions & Profile */}
        <div className="flex items-center gap-2 md:gap-3 flex-1 justify-end">
          
          {/* Mobile Search Icon */}
          <button
            onClick={() => setGlobalSearchOpen(true)}
            className="md:hidden p-2 rounded-lg hover:bg-leg-slate-50 text-leg-slate-500 transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Offline Toggle */}
          <button
            onClick={() => setIsOfflineMode(!isOfflineMode)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              isOfflineMode
                ? 'bg-leg-danger/10 text-leg-danger hover:bg-leg-danger/20'
                : 'bg-leg-success/10 text-leg-success hover:bg-leg-success/20'
            }`}
          >
            {isOfflineMode ? <WifiOff className="w-3.5 h-3.5" /> : <Wifi className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{isOfflineMode ? 'OFFLINE' : 'ONLINE'}</span>
          </button>

          {/* Sync Queue */}
          {offlineQueueCount > 0 && (
            <button
              onClick={triggerSyncOfflineQueue}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-leg-teal text-white rounded-lg text-xs font-bold hover:bg-leg-teal/90 transition-colors shadow-sm"
            >
              <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" />
              <span className="hidden sm:inline">Sync</span> ({offlineQueueCount})
            </button>
          )}

          <div className="h-6 w-px bg-leg-slate-200 hidden sm:block mx-1" />

          {/* Notifications */}
          <button className="relative p-2 rounded-lg hover:bg-leg-slate-50 text-leg-slate-500 transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-leg-danger rounded-full border-2 border-white" />
          </button>

          {/* Help */}
          <button className="hidden sm:flex p-2 rounded-lg hover:bg-leg-slate-50 text-leg-slate-500 transition-colors">
            <HelpCircle className="w-5 h-5" />
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="hidden sm:flex p-2 rounded-lg hover:bg-leg-slate-50 text-leg-slate-500 transition-colors"
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          {/* User Menu */}
          <div className="relative ml-1">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 p-1 pl-1.5 pr-2 rounded-lg hover:bg-leg-slate-50 border border-transparent hover:border-leg-slate-200 transition-all"
            >
              <div className="w-8 h-8 rounded bg-leg-navy text-white flex items-center justify-center text-sm font-bold">
                {user?.name?.split(' ').map((n: string) => n[0]).join('')}
              </div>
              <div className="hidden lg:flex flex-col items-start mr-1">
                <span className="text-sm font-semibold text-leg-navy leading-tight">{user?.name}</span>
                <span className="text-[10px] font-bold text-leg-teal uppercase tracking-wider">{user?.role}</span>
              </div>
              <ChevronDown className="w-4 h-4 text-leg-slate-400 hidden sm:block" />
            </button>

            {showUserMenu && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowUserMenu(false)} />
                <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl border border-leg-slate-200 shadow-xl py-1 z-50 animate-fade-in-up">
                  <div className="px-4 py-3 border-b border-leg-slate-100 bg-leg-slate-50/50">
                    <p className="text-sm font-bold text-leg-navy">{user?.name}</p>
                    <p className="text-xs font-semibold text-leg-teal uppercase mt-0.5">{user?.role}</p>
                  </div>
                  <div className="py-1">
                    <button
                      onClick={() => { setShowUserMenu(false); navigate('/profile'); }}
                      className="w-full text-left px-4 py-2 text-sm text-leg-slate-700 hover:bg-leg-slate-50 hover:text-leg-navy transition-colors flex items-center gap-2"
                    >
                      <div className="w-4 flex justify-center"><Settings className="w-4 h-4" /></div> My Profile
                    </button>
                    <button
                      onClick={() => { setShowUserMenu(false); navigate('/settings'); }}
                      className="w-full text-left px-4 py-2 text-sm text-leg-slate-700 hover:bg-leg-slate-50 hover:text-leg-navy transition-colors flex items-center gap-2"
                    >
                      <div className="w-4 flex justify-center"><Settings className="w-4 h-4" /></div> System Settings
                    </button>
                  </div>
                  <div className="py-1 border-t border-leg-slate-100">
                    <button
                      onClick={() => { setShowUserMenu(false); logout(); }}
                      className="w-full text-left px-4 py-2 text-sm font-medium text-leg-danger hover:bg-red-50 transition-colors flex items-center gap-2"
                    >
                      <div className="w-4 flex justify-center"><LogOut className="w-4 h-4" /></div> Sign Out
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

        </div>
      </div>
    </header>
  );
};

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import {
  ShieldCheck,
  Smartphone,
  LayoutDashboard,
  Sparkles,
  ClipboardList,
  MapPin,
  CheckCircle2,
  Wifi,
  WifiOff,
  RefreshCw,
  Building2,
  ChevronDown,
  Monitor,
  Menu,
  X,
  Sun,
  Moon,
} from 'lucide-react';

export const Navigation: React.FC = () => {
  const {
    role,
    setRole,
    activeView,
    setActiveView,
    selectedPark,
    setSelectedPark,
    parks,
    isMobileFrame,
    setIsMobileFrame,
    isOfflineMode,
    setIsOfflineMode,
    offlineQueueCount,
    triggerSyncOfflineQueue,
    darkMode,
    setDarkMode,
    notification,
    setNotification,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const roleOptions: { id: UserRole; label: string; badge: string; color: string }[] = [
    { id: 'engineer', label: 'Engineer', badge: 'Mobile Inspection', color: 'bg-teal-500/20 text-teal-400 border-teal-500/30' },
    { id: 'supervisor', label: 'Supervisor', badge: 'Approval Queue', color: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30' },
    { id: 'admin', label: 'Admin', badge: 'Enterprise Control', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
    { id: 'client', label: 'Client', badge: 'Compliance Portal', color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' },
  ];

  const currentRoleObj = roleOptions.find(r => r.id === role) || roleOptions[0];

  const navItems = [
    { id: 'landing', label: 'SaaS Overview', icon: Building2 },
    { id: 'engineer', label: 'Engineer App', icon: Smartphone },
    { id: 'admin', label: 'Admin', icon: LayoutDashboard },
    { id: 'supervisor', label: 'Supervisor', icon: ClipboardList },
    { id: 'client', label: 'Client Portal', icon: ShieldCheck },
    { id: 'ai_studio', label: 'AI Studio', icon: Sparkles, highlight: true },
    { id: 'map', label: 'Ride GPS Map', icon: MapPin },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/90 backdrop-blur-xl">
      {/* Top Banner / Notification Toast */}
      {notification && (
        <div className="bg-gradient-to-r from-teal-900/90 via-navy-900/90 to-slate-900/90 text-teal-200 px-4 py-2 text-xs font-medium flex items-center justify-between border-b border-teal-500/30 animate-fade-in">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
            {notification}
          </span>
          <button
            onClick={() => setNotification(null)}
            className="text-teal-400 hover:text-white font-bold ml-4"
          >
            ✕
          </button>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          {/* Logo & Platform Name */}
          <div className="flex items-center gap-3 shrink-0">
            <div
              onClick={() => setActiveView('landing')}
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 to-navy-800 p-0.5 shadow-lg shadow-teal-500/20 flex items-center justify-center cursor-pointer hover:scale-105 transition"
            >
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-teal-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base sm:text-lg tracking-tight text-white font-sans">
                  LEG Inspect <span className="text-teal-400 font-normal">Pro</span>
                </span>
                <span className="hidden sm:inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-teal-500/10 text-teal-300 border border-teal-500/20">
                  SaaS v2.4
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden xl:block">
                Amusement Park Inspection & Compliance Engine
              </p>
            </div>
          </div>

          {/* Desktop Navigation Tabs (Visible on MD and larger screens) */}
          <div className="hidden md:flex items-center gap-1 bg-slate-900/90 p-1 rounded-xl border border-slate-800 text-xs">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveView(item.id as any)}
                  className={`px-2.5 lg:px-3 py-1.5 rounded-lg font-medium transition flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-gradient-to-r from-teal-500 to-teal-600 text-slate-950 font-bold shadow-md'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${item.highlight && !isActive ? 'text-amber-300' : ''}`} />
                  <span className="whitespace-nowrap">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right Controls: Park Selector, Offline Mode, Frame Switcher, Role Selector */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Park Selector (Available on all screens) */}
            <div className="relative">
              <select
                value={selectedPark?.id || ''}
                onChange={e => {
                  const p = parks.find(x => x.id === e.target.value);
                  if (p) setSelectedPark(p);
                }}
                className="bg-slate-900 border border-slate-700/80 text-slate-200 text-xs rounded-xl px-2.5 py-1.5 sm:px-3 sm:py-2 pr-7 font-medium focus:outline-none focus:border-teal-500 appearance-none cursor-pointer max-w-[130px] sm:max-w-[180px] truncate"
              >
                {parks.map(p => (
                  <option key={p.id} value={p.id} className="bg-slate-900 text-slate-200">
                    {p.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Offline Mode Switcher */}
            <div className="flex items-center gap-1 bg-slate-900/90 border border-slate-800 px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-xl">
              <button
                onClick={() => setIsOfflineMode(!isOfflineMode)}
                className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg transition ${
                  isOfflineMode
                    ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                    : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                }`}
                title="Toggle Offline Mode"
              >
                {isOfflineMode ? (
                  <>
                    <WifiOff className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                    <span className="hidden lg:inline">Offline</span>
                  </>
                ) : (
                  <>
                    <Wifi className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="hidden lg:inline">Online</span>
                  </>
                )}
              </button>

              {offlineQueueCount > 0 && (
                <button
                  onClick={triggerSyncOfflineQueue}
                  className="bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-[10px] sm:text-[11px] px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm transition animate-bounce"
                  title="Sync local offline reports"
                >
                  <RefreshCw className="w-3 h-3" />
                  Sync ({offlineQueueCount})
                </button>
              )}
            </div>

            {/* Mobile View Toggle */}
            <button
              onClick={() => setIsMobileFrame(!isMobileFrame)}
              className={`p-1.5 sm:p-2 rounded-xl border transition hidden sm:flex items-center gap-1 text-xs font-medium ${
                isMobileFrame
                  ? 'bg-teal-500/20 border-teal-500/50 text-teal-300'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
              title="Toggle Mobile Phone Mockup View"
            >
              {isMobileFrame ? <Smartphone className="w-4 h-4 text-teal-400" /> : <Monitor className="w-4 h-4" />}
            </button>

            {/* Dark / Light Theme Switcher */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-1.5 sm:p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition flex items-center justify-center"
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {darkMode ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-teal-400" />
              )}
            </button>

            {/* Role Switcher Pill */}
            <div className={`flex items-center gap-1 p-1 rounded-xl border transition ${currentRoleObj.color}`}>
              <select
                value={role}
                onChange={e => setRole(e.target.value as UserRole)}
                className="bg-transparent text-xs font-bold text-inherit focus:outline-none px-1.5 py-0.5 cursor-pointer"
              >
                {roleOptions.map(r => (
                  <option key={r.id} value={r.id} className="bg-slate-900 text-slate-200">
                    Role: {r.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white md:hidden"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-teal-400" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation (When Hamburger toggled or horizontal scroll) */}
      <div className={`${mobileMenuOpen ? 'block' : 'hidden'} md:hidden bg-slate-900 border-b border-slate-800 px-4 py-3 space-y-2 animate-fade-in`}>
        <div className="grid grid-cols-2 gap-2 text-xs">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveView(item.id as any);
                  setMobileMenuOpen(false);
                }}
                className={`p-2.5 rounded-xl font-medium transition flex items-center gap-2 border ${
                  isActive
                    ? 'bg-teal-500 text-slate-950 border-teal-400 font-bold'
                    : 'bg-slate-950/80 border-slate-800 text-slate-300'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Horizontal Pill Scroll Row (Always available on small screens) */}
      <div className="flex md:hidden overflow-x-auto gap-2 px-4 py-2 border-t border-slate-800/80 bg-slate-950/95 text-xs no-scrollbar">
        {navItems.map(item => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id as any)}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap font-medium transition ${
                isActive
                  ? 'bg-teal-500 text-slate-950 font-bold shadow'
                  : 'text-slate-400 hover:text-white bg-slate-900/60 border border-slate-800'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </header>
  );
};

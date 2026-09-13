import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { KpiCard } from '../common/KpiCard';
import {
  ClipboardList,
  CheckCircle2,
  FileEdit,
  WifiOff,
  MapPin,
  Clock,
  Play,
  Calendar
} from 'lucide-react';

export const EngineerDashboard: React.FC = () => {
  const { user } = useAuth();
  
  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="space-y-6 md:space-y-8 animate-fade-in-up pb-20 md:pb-6">
      
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl md:text-3xl font-bold text-leg-navy tracking-tight">{greeting()}, {user?.name || 'Engineer'}</h1>
        <p className="text-leg-slate-500 text-sm font-medium flex items-center gap-2">
          <Calendar className="w-4 h-4 text-leg-teal" /> Today's Work
        </p>
      </div>

      {/* Next Inspection Hero Card (Mobile-First Focus) */}
      <div className="card glass-panel bg-gradient-to-br from-leg-navy to-leg-blue-dark border-none shadow-glass text-white overflow-hidden relative group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none" />
        
        <div className="p-5 md:p-8 relative z-10 flex flex-col md:flex-row gap-6 md:items-center justify-between">
          <div className="space-y-4 flex-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-leg-teal/20 text-leg-teal border border-leg-teal/30 text-[10px] font-bold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-leg-teal animate-pulse" />
              Next Inspection
            </div>
            
            <div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-1">Tower Crane TC-204</h2>
              <p className="text-leg-slate-200 font-medium text-sm">Alton Kingdom Theme Park</p>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <div className="flex items-center gap-2 text-sm">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                  <Clock className="w-4 h-4 text-leg-teal" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-leg-slate-300 font-medium uppercase tracking-wider">Time</span>
                  <span className="font-bold">09:30 AM</span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-leg-teal" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-leg-slate-300 font-medium uppercase tracking-wider">Location</span>
                  <span className="font-bold">Zone A</span>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full md:w-auto mt-2 md:mt-0">
            <button className="w-full md:w-auto btn bg-leg-teal hover:bg-leg-teal/90 text-white border border-leg-teal/50 shadow-lg shadow-leg-teal/20 py-3 px-6 rounded-xl text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 group-hover:scale-[1.02] transition-transform">
              Start Inspection
              <Play className="w-4 h-4 fill-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        <KpiCard title="Pending" value="4" icon={ClipboardList} className="!p-4" />
        <KpiCard title="Completed" value="2" icon={CheckCircle2} className="!p-4" />
        <KpiCard title="Drafts" value="1" icon={FileEdit} className="!p-4" />
        <KpiCard title="Offline Sync" value="3" icon={WifiOff} className="!p-4" trend={3} trendLabel="ready" />
      </div>

      {/* Upcoming Work List */}
      <div className="card p-5 glass-panel">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-base font-bold text-leg-navy">Later Today</h3>
        </div>
        
        <div className="space-y-3">
          {[
            { id: 1, time: '11:00 AM', title: 'Roller Coaster R-01', location: 'Zone C' },
            { id: 2, time: '02:15 PM', title: 'Scaffolding S-99', location: 'Zone B' },
            { id: 3, time: '04:00 PM', title: 'Water Slide WS-2', location: 'Aqua Loop' },
          ].map(item => (
            <div key={item.id} className="flex items-center gap-3 p-3 rounded-xl border border-leg-slate-200 hover:border-leg-teal hover:bg-leg-slate-50 transition-colors cursor-pointer">
              <div className="w-12 h-12 rounded-lg bg-leg-slate-100 flex flex-col items-center justify-center shrink-0">
                <span className="text-xs font-bold text-leg-navy leading-none">{item.time.split(' ')[0]}</span>
                <span className="text-[9px] font-bold text-leg-slate-500">{item.time.split(' ')[1]}</span>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-bold text-leg-navy truncate">{item.title}</h4>
                <p className="text-xs text-leg-slate-500 font-medium truncate mt-0.5">{item.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
    </div>
  );
};

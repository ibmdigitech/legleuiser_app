import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  CalendarClock,
  ChevronLeft,
  ChevronRight,
  Filter,
  UsersRound,
  Wand2,
  Clock,
  MapPin,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

type ScheduleViewMode = 'day' | 'week' | 'month' | 'timeline' | 'engineer';
type ScheduleStatus = 'Pending' | 'Assigned' | 'Confirmed' | 'En Route' | 'On Site' | 'Inspection' | 'Review' | 'Completed';

const STATUS_COLORS: Record<ScheduleStatus, string> = {
  Pending: 'bg-leg-slate-100 text-leg-slate-600 border-leg-slate-200',
  Assigned: 'bg-indigo-50 text-indigo-600 border-indigo-200',
  Confirmed: 'bg-leg-info/10 text-leg-info border-leg-info/20',
  'En Route': 'bg-leg-teal/10 text-leg-teal border-leg-teal/20',
  'On Site': 'bg-amber-50 text-amber-600 border-amber-200',
  Inspection: 'bg-leg-warning/10 text-leg-warning border-leg-warning/20',
  Review: 'bg-pink-50 text-pink-600 border-pink-200',
  Completed: 'bg-leg-success/10 text-leg-success border-leg-success/20',
};

export const MaintenanceView: React.FC = () => {
  const [viewMode, setViewMode] = useState<ScheduleViewMode>('engineer');

  const engineers = [
    { id: 1, name: 'Alex Carter', role: 'Senior Engineer', available: true },
    { id: 2, name: 'Marcus Vance', role: 'Mechanical Inspector', available: false },
    { id: 3, name: 'Sarah Jenkins', role: 'Electrical Specialist', available: true },
    { id: 4, name: 'John Engineer', role: 'General Inspector', available: true },
  ];

  const schedule = [
    { id: 'JOB-2026-101', time: '08:00', duration: 2, client: 'Alton Kingdom', equip: 'Tower Crane TC-204', engineer: 'Alex Carter', loc: 'Zone A', status: 'On Site' as ScheduleStatus },
    { id: 'JOB-2026-102', time: '11:00', duration: 1.5, client: 'Galaxy Indoor', equip: 'Cyber Coaster Express', engineer: 'Sarah Jenkins', loc: 'Level 2', status: 'Confirmed' as ScheduleStatus },
    { id: 'JOB-2026-103', time: '13:00', duration: 3, client: 'Aqua Loop', equip: 'Mega Tornado Slide', engineer: 'Alex Carter', loc: 'Water Park', status: 'Assigned' as ScheduleStatus },
  ];

  return (
    <div className="space-y-6 animate-fade-in-up flex flex-col h-full">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shrink-0">
        <div>
          <h1 className="text-2xl font-bold text-leg-navy flex items-center gap-2">
            <CalendarClock className="w-6 h-6 text-leg-teal" /> Scheduled Work
          </h1>
          <p className="text-sm text-leg-slate-500 mt-1">Manage engineer schedules, assignments, and availability.</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn btn-outline text-xs text-leg-slate-600">
            <AlertTriangle className="w-3.5 h-3.5 text-leg-warning" /> Conflict Detection
          </button>
          <button className="btn btn-outline text-xs">
            <Filter className="w-3.5 h-3.5" /> Filters
          </button>
          <button className="btn btn-primary text-xs bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/20">
            <Wand2 className="w-4 h-4" /> Auto Allocate
          </button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="card glass-panel p-3 flex flex-col md:flex-row justify-between items-center gap-4 shrink-0 border-leg-teal/20">
        
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-leg-slate-100 rounded-lg p-1">
            <button className="p-1 hover:bg-white rounded text-leg-slate-500 transition-colors"><ChevronLeft className="w-4 h-4" /></button>
            <span className="px-3 text-xs font-bold text-leg-navy w-24 text-center">Today</span>
            <button className="p-1 hover:bg-white rounded text-leg-slate-500 transition-colors"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-leg-slate-100 p-1 rounded-lg">
          {['day', 'week', 'month', 'timeline', 'engineer'].map((mode) => (
            <button 
              key={mode}
              onClick={() => setViewMode(mode as ScheduleViewMode)}
              className={`px-3 py-1.5 rounded flex items-center gap-1.5 text-xs font-bold capitalize transition-all ${viewMode === mode ? 'bg-white text-leg-navy shadow-sm' : 'text-leg-slate-500 hover:text-leg-navy'}`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Main Schedule Content */}
      <div className="flex-1 min-h-0 flex gap-4 overflow-hidden">
        
        {/* Engineers Sidebar (Visible in Engineer Mode) */}
        {viewMode === 'engineer' && (
          <div className="w-64 card glass-panel p-4 flex flex-col shrink-0">
            <h3 className="text-sm font-bold text-leg-navy mb-4 flex items-center gap-2">
              <UsersRound className="w-4 h-4 text-leg-teal" /> Availability
            </h3>
            <div className="flex-1 overflow-y-auto space-y-2 scrollbar-thin">
              {engineers.map(eng => (
                <div key={eng.id} className="p-3 rounded-lg border border-leg-slate-200 hover:border-leg-teal/50 transition-colors cursor-pointer bg-white">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-sm text-leg-navy">{eng.name}</span>
                    <span className={`w-2 h-2 rounded-full ${eng.available ? 'bg-leg-success' : 'bg-leg-warning'}`} title={eng.available ? 'Available' : 'Busy'} />
                  </div>
                  <span className="text-xs text-leg-slate-500">{eng.role}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Schedule Grid */}
        <div className="flex-1 card glass-panel bg-white/50 overflow-auto scrollbar-thin relative">
          
          {viewMode === 'engineer' ? (
            <div className="min-w-[800px] h-full flex flex-col">
              {/* Time header */}
              <div className="flex border-b border-leg-slate-200 sticky top-0 bg-white/80 backdrop-blur-md z-20">
                <div className="w-24 shrink-0 border-r border-leg-slate-200 p-3 text-xs font-bold text-leg-slate-500">Engineer</div>
                {Array.from({length: 10}).map((_, i) => (
                  <div key={i} className="flex-1 p-3 text-xs font-bold text-leg-slate-500 border-r border-leg-slate-100 last:border-0 text-center">
                    {i + 8}:00
                  </div>
                ))}
              </div>

              {/* Grid body */}
              <div className="flex-1 relative">
                {engineers.map(eng => (
                  <div key={eng.id} className="flex border-b border-leg-slate-100 h-24 relative group hover:bg-leg-slate-50/50">
                    <div className="w-24 shrink-0 border-r border-leg-slate-200 p-3 flex items-center justify-center text-xs font-semibold text-leg-slate-700 bg-white sticky left-0 z-10">
                      {eng.name.split(' ')[0]}
                    </div>
                    {/* Background Grid */}
                    {Array.from({length: 10}).map((_, i) => (
                      <div key={i} className="flex-1 border-r border-leg-slate-100 last:border-0" />
                    ))}
                    
                    {/* Jobs for this engineer */}
                    {schedule.filter(j => j.engineer === eng.name).map(job => {
                      const startHour = parseInt(job.time.split(':')[0]) - 8;
                      const leftPercent = (startHour / 10) * 100;
                      const widthPercent = (job.duration / 10) * 100;
                      
                      return (
                        <div 
                          key={job.id} 
                          className="absolute top-2 bottom-2 rounded-lg border shadow-sm p-2 flex flex-col cursor-move hover:shadow-md transition-shadow group/card"
                          style={{ 
                            left: `calc(96px + ${leftPercent}% - (96px * ${leftPercent/100}))`, 
                            width: `calc(${widthPercent}% - (96px * ${widthPercent/100}))`,
                            backgroundColor: 'white',
                            borderColor: '#E2E8F0'
                          }}
                        >
                          <div className="flex justify-between items-start mb-1">
                            <span className="text-[10px] font-bold text-leg-navy truncate">{job.id}</span>
                            <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border uppercase tracking-wider ${STATUS_COLORS[job.status]}`}>
                              {job.status}
                            </span>
                          </div>
                          <span className="text-xs font-semibold text-leg-slate-700 truncate">{job.equip}</span>
                          <span className="text-[10px] text-leg-slate-500 truncate">{job.client}</span>
                          <div className="absolute inset-0 bg-leg-teal/5 opacity-0 group-hover/card:opacity-100 pointer-events-none rounded-lg transition-opacity" />
                        </div>
                      );
                    })}
                  </div>
                ))}
                
                {/* Current Time Indicator */}
                <div className="absolute top-0 bottom-0 left-[45%] w-px bg-leg-danger z-10">
                  <div className="absolute -top-1.5 -left-1.5 w-3 h-3 rounded-full bg-leg-danger" />
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-leg-slate-400 text-sm">
              Please select Engineer view mode for the best scheduling experience.
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
